import 'package:hublots_prestataire/size_configuration.dart';
import 'package:flutter/material.dart';

import 'component/body.dart';

class CodePhoneScreem extends StatelessWidget {
  const CodePhoneScreem({super.key, required this.phoneNumber});
  static String routeName = '/code_phone_screen';
  final String phoneNumber;

  @override
  Widget build(BuildContext context) {
    SizeConfig().init(context);
    return Scaffold(
      backgroundColor: Colors.transparent,
      body: Body(
        userPhone: phoneNumber,
      ),
    );
  }
}
