import 'package:flutter/material.dart';

class Nav {
  static Future to(BuildContext context, Widget widget) async {
    return await Navigator.push(
        context, MaterialPageRoute(builder: (context) => widget));
  }

  static back(BuildContext context) {
    Navigator.pop(context);
  }

  static toReplacement(BuildContext context, Widget widget) {
    Navigator.pushAndRemoveUntil(
      context,
      MaterialPageRoute(
        builder: (context) => widget,
      ),
      (route) => false,
    );
  }
}
