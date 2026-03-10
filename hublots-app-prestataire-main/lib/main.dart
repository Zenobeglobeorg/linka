import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:hublots_prestataire/blocs/auth/auth_form_bloc.dart';
import 'package:hublots_prestataire/blocs/auth/auth_form_event.dart';

import 'route.dart';
import 'screens/presentation_screens/presention_screen.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiBlocProvider(
        providers: [
          BlocProvider(
              create: (context) => AuthBloc()..add(const AuthCreateUserEvent()))
        ],
        child: MaterialApp(
          debugShowCheckedModeBanner: false,
          routes: route,
          initialRoute: PresentationScreen.routeName,
        ));
  }
}
