// Define a class to represent subscription data
import 'package:flutter/material.dart';

class SubscriptionPlan {
  final String title;
  final Color color;
  final int services;
  final int offres;
  final double commission;
  final int transactions;
  final int promotions;
  final bool assistance24h24;
  final bool packActif;
  final int? prix; // Null if free

  SubscriptionPlan({
    required this.title,
    required this.color,
    required this.services,
    required this.offres,
    required this.commission,
    required this.transactions,
    required this.promotions,
    required this.assistance24h24,
    required this.packActif,
    this.prix,
  });
}