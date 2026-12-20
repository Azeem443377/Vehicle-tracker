import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const db = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {

    try {
        const data = event.body
            ? JSON.parse(event.body)
            : event;

        const { carId, timestamp, latitude, longitude, speed } = data;

        if (
            typeof carId !== "string" ||
            !carId.trim() ||
            !Number.isSafeInteger(timestamp) ||
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            !Number.isFinite(speed) ||
            latitude < -90 || latitude > 90 ||
            longitude < -180 || longitude > 180 ||
            speed < 0
        ) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Invalid telemetry"
                })
            };
        }

        await db.send(new PutCommand({
            TableName: "VehicleLocations",
            Item: {
                carId,
                timestamp,
                latitude,
                longitude,
                speed
            }
        }));

        return {
            statusCode: 201,
            body: JSON.stringify({
                message: "Location saved successfully"
            })
        };

    } catch (error) {

        console.error(error);

        return {
            statusCode: error instanceof SyntaxError ? 400 : 500,
            body: JSON.stringify({
                message: error instanceof SyntaxError
                    ? "Invalid JSON"
                    : "Unable to save location"
            })
        };
    }
};