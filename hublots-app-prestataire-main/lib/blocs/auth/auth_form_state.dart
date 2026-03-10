import 'package:equatable/equatable.dart';
import 'package:hublots_prestataire/model/auth_response.dart';
import 'package:hublots_prestataire/model/user.model.dart';

sealed class AuthState extends Equatable {
  const AuthState();
  @override
  List<Object> get props => [];
}

final class AuthInitial extends AuthState {}

final class AuthLoading extends AuthState {}

final class AuthCurrentUser extends AuthState {
  final User user;
  const AuthCurrentUser({required this.user});
}

final class AuthUserCreated extends AuthState {
  final SuccessAuth authResponse;
  const AuthUserCreated({required this.authResponse});
}

final class AuthOtpVerified extends AuthState {
  final String phoneNumber;
  const AuthOtpVerified({required this.phoneNumber});
}

final class AuthUserSuccess extends AuthState {
  final User user;
  const AuthUserSuccess({required this.user});
}

final class AuthError extends AuthState {
  final ErrorAuth errorAuth;
  const AuthError({required this.errorAuth});
}

final class AuthUserProfile extends AuthState {
  final User user;
  const AuthUserProfile({required this.user});
}

final class UsersuccessAuth extends AuthState {
  final SuccessAuth authSuccess;
  const UsersuccessAuth({required this.authSuccess});
}
