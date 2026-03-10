import 'dart:async';

import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:hublots_prestataire/blocs/auth/auth_form_event.dart';
import 'package:hublots_prestataire/blocs/auth/auth_form_state.dart';
import 'package:hublots_prestataire/model/auth_response.dart';
import 'package:hublots_prestataire/model/user.model.dart';
import 'package:hublots_prestataire/services/auth.dart';

class AuthBloc extends Bloc<AuthEvent, AuthState> {
  AuthBloc() : super(AuthInitial()) {
    on<AuthSignEmailAndPasswordEvent>(_authUserCredentiel);
  }
}

final authService = AuthService();
User user = User.empty();
Object authResponse = SuccessAuth.empty();
ErrorAuth errorResponse = ErrorAuth.empty();

FutureOr<void> _authUserCredentiel(
    AuthSignEmailAndPasswordEvent event, Emitter<AuthState> emit) async {
  emit(AuthLoading());

  try {
    authResponse = await authService.login(event);
    if (authResponse is SuccessAuth) {
      emit(UsersuccessAuth(authSuccess: authResponse as SuccessAuth));
    } else {
      emit(AuthError(errorAuth: authResponse as ErrorAuth));
    }
  } catch (e) {
    emit(AuthError(errorAuth: ErrorAuth(message: e.toString(), status: 0)));
  }

  // FutureOr<void> _userProfile(
  //     AuthGetCurrentUserEvent event, Emitter<AuthState> emit) async {
  //   // emit(AuthLoading());
  //   try {
  //     final user = await authService.getCurrentUsers() as User;
  //     emit(AuthUserProfile(user: user));
  //   } catch (e) {
  //     emit(AuthError(errorAuth: e as ErrorAuth));
  //   }
  // }
}
