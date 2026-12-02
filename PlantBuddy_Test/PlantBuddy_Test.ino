#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

ESP8266WebServer server(80);
int moisturePercent = 0;
const int relayPin = D1;

// Wi-Fi information
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";

void setup() {
  Serial.begin(115200);
  digitalWrite(relayPin, LOW);
  pinMode(relayPin, OUTPUT);
  

  WiFi.begin(ssid, password);

  Serial.print("Connecting to WiFi");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println();
  Serial.println("WiFi Connected!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());
  server.on("/moisture", HTTP_GET, []() {
  server.sendHeader("Access-Control-Allow-Origin", "*");

  String json = "{\"moisture\":" + String(moisturePercent) + "}";

  server.send(200, "application/json", json);
});

server.on("/water", HTTP_POST, []() {
  server.sendHeader("Access-Control-Allow-Origin", "*");

  digitalWrite(relayPin, HIGH);
  Serial.println("Watering simulation started");

  delay(3000);

  digitalWrite(relayPin, LOW);
  Serial.println("Watering simulation completed");

  server.send(200, "application/json", "{\"watering\":false}");
});

server.begin();
}

void loop() {
  server.handleClient();
  long total = 0;

for (int i = 0; i < 20; i++) {
  total += analogRead(A0);
  delay(20);
}
int rawMoisture = total / 20;
  int dryValue = 750;
  int wetValue = 417;

  moisturePercent = map(rawMoisture, dryValue, wetValue, 0, 100);
  moisturePercent = constrain(moisturePercent, 0, 100);

  Serial.print("Moisture: ");
  Serial.print(moisturePercent);
  Serial.println("%");

  delay(1000);
}
