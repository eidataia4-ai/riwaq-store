class AppConfig {
  // Change this for your test environment.
  // Android emulator: http://10.0.2.2:4000/api
  // iOS simulator: http://localhost:4000/api
  // Physical phone: use your development machine's LAN IP.
  static const apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://10.0.2.2:4000/api',
  );
}
