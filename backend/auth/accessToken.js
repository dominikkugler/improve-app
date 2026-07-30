import { SignJWT, jwtVerify } from 'jose';

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is not set');
}

const accessTokenSecret = new TextEncoder().encode(
    process.env.JWT_SECRET
)

const issuer = 'improve-app';
const audience = 'improve-app-api';

export async function createAccessToken(userId, userRole) {
    return new SignJWT({ role: userRole })
        .setProtectedHeader({
            alg: 'HS256',
            typ: 'JWT',
        })
        .setSubject(userId)
        .setIssuer(issuer)
        .setAudience(audience)
        .setIssuedAt()
        .setExpirationTime('15m')
        .sign(accessTokenSecret);
}

export async function verifyAccessToken(token) {
    const { payload } = await jwtVerify(token, accessTokenSecret, {
        algorithms: ['HS256'],
        issuer,
        audience,
    });

    return payload;
}