import 'package:flutter/material.dart';
import 'package:hublots_prestataire/size_configuration.dart';

import 'components/body.dart';


class PresentationScreen extends StatelessWidget {
  static String routeName = "/presentation";
  const PresentationScreen({super.key});

  @override
  Widget build(BuildContext context) {
    SizeConfig().init(context);
    return const Scaffold(
      body: Body(),
    );
  }
}
