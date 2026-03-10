import 'dart:convert';
import 'dart:io';

import 'package:http/http.dart' as _httpClient;
import 'package:hublots_prestataire/blocs/auth/auth_form_event.dart';
import 'package:hublots_prestataire/blocs/auth/auth_form_state.dart' as app;
import 'package:hublots_prestataire/model/auth_response.dart';
import 'package:hublots_prestataire/model/user.model.dart';

// auth_service.dart
// Pour téléphone physique sur le même Wi‑Fi : utilisez l’IP de votre PC (ex. 192.168.137.2).
// Pour émulateur Android sur le PC : utilisez http://10.0.2.2:8080/api
// Pour API en ligne (Heroku/Railway) : remettez l’URL de déploiement.
const String kApiBaseUrl = 'http://192.168.1.197:8080/api';

class AuthService {
  static const host = kApiBaseUrl;

  Future<Object> login(AuthSignEmailAndPasswordEvent data) async {
    final response = await _httpClient.post(
      Uri.parse('$host/auth/login'),
      headers: <String, String>{
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: jsonEncode({'password': data.password, 'email': data.email}),
    );

    if (response.statusCode == 200 || response.statusCode == 201) {
      late final data = SuccessAuth.fromJson(jsonDecode(response.body));
      late final user = getCurrentUsers(data.accessToken);
      print(user);
      return data;
    } else {
      return ErrorAuth.fromJson(jsonDecode(response.body));
    }
  }

  Future<Object> getCurrentUsers(String token) async {
    final request = await _httpClient.get(
      Uri.parse('$host/users/profile'),
      headers: <String, String>{
        'Content-Type': 'application/json; charset=UTF-8',
        'Authorization': 'Bearer $token'
      },
    );
    if (request.statusCode == 200 || request.statusCode == 201) {
      final data = UserProfile.fromJson(jsonDecode(request.body));
      return data.user;
    } else {
      return ErrorAuth.fromJson(jsonDecode(request.body));
    }
  }
}
