import 'package:flutter/material.dart';

class ToastService {
  static void _show(BuildContext? context, String msg, Color color) {
    if (context == null) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(msg, style: const TextStyle(color: Colors.white)),
        backgroundColor: color,
        behavior: SnackBarBehavior.floating,
        duration: const Duration(seconds: 4),
      ),
    );
  }

  static void errorMessage(String msg, {BuildContext? context}) {
    _show(context, msg, Colors.red);
  }

  static void warningMessage(String msg, Color? color, {BuildContext? context}) {
    _show(context, msg, color ?? Colors.yellow);
  }

  static void successMessage(String msg, Color? color, {BuildContext? context}) {
    _show(context, msg, color ?? Colors.green);
  }
}
