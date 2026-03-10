import 'dart:async';

import 'package:flutter/cupertino.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter/widgets.dart';
import 'package:hublots_prestataire/configuration.dart';
import 'package:hublots_prestataire/screens/component/button_custom.dart';
import 'package:hublots_prestataire/screens/add_service/description_service/components/background_add_service.dart';
import 'package:hublots_prestataire/screens/authentification/etape_authentification/etape_authenfication_screen.dart';
import 'package:hublots_prestataire/screens/authentification/phone_number_screen/phone_number_screen.dart';
import 'package:hublots_prestataire/screens/blot_screen/components/cancel_button.dart';
import 'package:hublots_prestataire/size_configuration.dart';
import 'package:flutter/material.dart';
import 'package:otp_input_editor/otp_input_editor.dart';

class Body extends StatefulWidget {
  Body({super.key, required this.userPhone});
  String userPhone;

  @override
  State<Body> createState() => _BodyState();
}

class _BodyState extends State<Body> {
  late final TextEditingController _otpData = TextEditingController();
  static const maxSeconds = 30;
  int remainingSeconds = maxSeconds;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _startCountdown();
  }

  @override
  void dispose() {
    super.dispose();
    _otpData.dispose();
    _timer?.cancel();
  }

  void _startCountdown() {
    _timer?.cancel();
    _timer = Timer.periodic(Duration(seconds: 1), (timer) {
      setState(() {
        if (remainingSeconds > 0) {
          remainingSeconds--;
        } else {
          _timer?.cancel();
        }
      });
    });
  }

  void _stopCountdown() {
    _timer?.cancel();
  }

  void _resetCountdown() {
    _timer?.cancel();
    setState(() {
      remainingSeconds = maxSeconds;
    });
  }

  @override
  Widget build(BuildContext context) {
    return BackgroundAddService(
      widget: Column(
        children: [
          Padding(
              padding: EdgeInsets.only(
                  top: 10, right: getProportionateScreenWidth(660)),
              child: IconButton(
                  onPressed: () {
                    Navigator.pushNamed(context, PhoneNumberScreen.routeName);
                  },
                  icon: const Icon(Icons.arrow_back))),
          const EspaceMenuWidget(taille: 100),
          textPresentation(
              msg: 'Consulter votre messagerie',
              fontWeight: FontWeight.bold,
              size: 24.12),
          Padding(
            padding: EdgeInsets.only(
                top: getProportionateScreenWidth(2),
                left: getProportionateScreenWidth(21),
                right: getProportionateScreenWidth(21)),
            child: textPresentation(
              msg: 'Code envoyé au +237 ${widget.userPhone}',
              fontWeight: FontWeight.normal,
              size: 11,
            ),
          ),
          const EspaceMenuWidget(),
          Container(
            child: OtpInputEditor(
              otpLength: 4,
              obscureText: false,
              onOtpChanged: (value) {
                print(value.length);
                setState(() {
                  _otpData.text = value;
                });
              },
              onInitialization: (OtpInputController otpInputController) {
                setState(() {});
              },
              invalid: true,
              otpTextFieldBackgroundColor: Colors.white,
              cursorHeight: 25,
              boxShadow: const [
                BoxShadow(
                  color: Colors.black12,
                  blurRadius: 2.0,
                  spreadRadius: 1.0,
                ),
              ],
              fieldHeight: 58.0,
              cursorWidth: 0.5,
              textInputStyle: const TextStyle(
                fontSize: 20.0,
                color: Colors.black,
                fontWeight: FontWeight.bold,
              ),
              boxDecoration: BoxDecoration(
                border: Border.all(
                  color: Colors.grey,
                  width: 1.0,
                ),
                borderRadius: BorderRadius.circular(5.0),
              ),
            ),
          ),
          const EspaceMenuWidget(),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              textPresentation(
                  msg: '${remainingSeconds}s',
                  fontWeight: FontWeight.normal,
                  size: 13),
              SizedBox(width: getProportionateScreenWidth(10)),
              TextButton(
                  onPressed: () => {
                        if (remainingSeconds > 0)
                          {null}
                        else
                          {_resetCountdown(), _startCountdown()}
                      },
                  child: textPresentation(
                    msg: 'Renvoyer le code?',
                    color:
                        remainingSeconds > 0 ? Colors.grey : Color(0xFF1E88E5),
                    fontWeight: FontWeight.normal,
                    size: 13,
                  )),
            ],
          ),
          const EspaceMenuWidget(),
          ButtomCustom(
              press: () {
                Navigator.pushNamed(
                    context, EtapeAuthentificationScreen.routeName);
              },
              msg: 'Confirmer',
              isValided: _otpData.text.isNotEmpty &&
                  _otpData.text.length == 4 &&
                  remainingSeconds > 0),
          const EspaceMenuWidget(),
          CancelButtom(press: () {}),
        ],
      ),
    );

    //   Padding(
    // padding: EdgeInsets.only(
    //     left: getProportionateScreenHeight(20),
    //     right: getProportionateScreenWidth(20)),
    // ));
  }
}
