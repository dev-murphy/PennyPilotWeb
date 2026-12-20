import type { AuthRequest } from "~~/shared/types/api/authRequest";

export default defineEventHandler(async (event) => {
  const { firstName, lastName, email, password } = await readValidatedBody(event, registerFormSchema.parse);
  const config = useRuntimeConfig();

  try {
    const resppnse = await $fetch<AuthRequest>("/api/auth/register", {
      baseURL: config.apiBaseUrl,
      method: "POST",
      body: {
        firstName,
        lastName,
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
        accessTokenExpiresAt: new Date(resppnse.expiresAt),
        refreshTokenExpiresAt: new Date(resppnse.refreshTokenExpiresAt),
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