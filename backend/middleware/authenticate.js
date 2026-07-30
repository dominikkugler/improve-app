import { verifyAccessToken } from '../auth/accessToken.js';

export async function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            error: 'Authorization header is missing',
        });
    }

    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({
            error: 'Authorization header must use the Bearer scheme',
        });
    }

    try {
        const payload = await verifyAccessToken(token);

        if (!payload.sub) {
            return res.status(401).json({
                error: 'Invalid access token: subject (user ID) is missing',
            });
        }

        req.user = { 
            id: payload.sub,
            role: payload.role,
        };
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            error: 'Invalid or expired access token',
        });
    }
    }