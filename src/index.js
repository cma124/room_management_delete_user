import { Client, Users } from "node-appwrite";

export default async ({ req, res }) => {
  const payload = JSON.parse(req.body);
  const userIdToDelete = payload.userId;

  if (!userIdToDelete) {
    return res.json({ error: "Missing userId in request payload." }, 400);
  }

  const client = new Client();
  client
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

  const users = new Users(client);

  try {
    await users.delete(userIdToDelete);

    return res.json({
      success: true,
      message: `User ${userIdToDelete} deleted.`,
    });
  } catch (error) {
    let statusCode = error.code || 500;
    let errorMessage =
      error.message || "An unknown error occurred during deletion.";

    return res.json({ success: false, error: errorMessage }, statusCode);
  }
};
