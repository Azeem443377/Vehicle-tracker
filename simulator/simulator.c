#include <stdio.h>
#include <time.h>
#include <windows.h>

int main(void)
{
    double latitude = 40.0000;
    double longitude = -100.0000;
    int speed = 40;

    for (int i = 0; i < 10; i++)
    {
        long long timestamp = (long long)time(NULL);

        printf(
            "{\"carId\":\"CAR001\","
            "\"timestamp\":%lld,"
            "\"latitude\":%.6f,"
            "\"longitude\":%.6f,"
            "\"speed\":%d}\n",
            timestamp,
            latitude,
            longitude,
            speed
        );

        latitude += 0.0001;
        longitude += 0.0001;

        Sleep(2000);
    }

    return 0;
}