import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const db = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {

    try {
        const carId = event.pathParameters?.carId
            || event.carId;

        if (typeof carId !== "string" || !carId.trim()) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    message: "Missing carId"
                })
            };
        }

        const result = await db.send(new QueryCommand({
            TableName: "VehicleLocations",
            KeyConditionExpression: "carId = :id",
            ExpressionAttributeValues: {
                ":id": carId
            },
            ScanIndexForward: false,
            Limit: 1
        }));

        if (!result.Items || result.Items.length === 0) {
            return {
                statusCode: 404,
                body: JSON.stringify({
                    message: "Vehicle not found"
                })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify(result.Items[0])
        };

    } catch (error) {

        console.error(error);

        return {
            statusCode: 500,
            body: JSON.stringify({
                message: "Unable to retrieve location"
            })
        };
    }
};