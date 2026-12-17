import type { LoginRequest } from "~~/shared/types/loginRequest";
import { bodySchema } from "~~/shared/utils/validator";

export default defineEventHandler(async (event) => {
  const { email, password } = await readValidatedBody(event, bodySchema.parse);
  const config = useRuntimeConfig();
  
  try {
    const resppnse = await $fetch<LoginRequest>("/api/auth/login", {
      baseURL: config.apiBaseUrl,
      method: "POST",
      body: {
        email,
        password,
      },
    });
  
    await setUserSession(event, {
      user: {
        id: resppnse.user.id,
        email: resppnse.user.email,
        role: resppnse.user.role,
      },
      loggedInAt: new Date(),
      secure: {
        accessToken: resppnse.accessToken,
        refreshToken: resppnse.refreshToken,
        accessTokenExpiresAt: resppnse.expiresAt,
        refreshTokenExpiresAt: resppnse.expiresAt,
      },
    });
  
    return {
      statusCode: 200,
      user: resppnse.user,
    };
  } catch (error) {
    console.log(error);
    throw createError({
      statusCode: 500,
      statusMessage: 'Unable to process the message',
    });
  }
});
