import 'package:flutter/material.dart';

import 'components/body.dart';

class SubscriptionScreen extends StatelessWidget {
  const SubscriptionScreen({super.key});
  static String routeName = "/subscriptionScreen";
  @override
  Widget build(BuildContext context) {
    return const Scaffold(
      backgroundColor: Colors.white,
      body: Body(),
    );
  }
}
/**
 * class PremiumCard extends StatelessWidget {
  final Map<String, dynamic> premiumData;

  const PremiumCard({Key? key, required this.premiumData}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.amber,
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text(
              'Premium',
              style: TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 16),
            _buildFeatureRow(Icons.check_box, 'Services Illimités'),
            _buildFeatureRow(Icons.local_offer, 'Offres Illimitées'),
            _buildFeatureRow(Icons.percent, '${(premiumData['commission'] * 100).toInt()}% commissions'),
            _buildFeatureRow(Icons.compare_arrows, 'Transactions Illimités'),
            _buildFeatureRow(Icons.volume_up, 'Promotions Illimitées'),
            _buildFeatureRow(Icons.headset_mic, 'Assistance 24h/24'),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: premiumData['packActif'] ? null : () {},
              child: Text(premiumData['packActif'] ? 'Pack actif' : 'Activer'),
            ),
            const SizedBox(height: 16),
            Text(
              'Frais de souscription :',
              style: TextStyle(
                fontSize: 16,
              ),
            ),
            Text(
              '${premiumData['prix']} fcfa',
              style: TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.bold,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFeatureRow(IconData icon, String text) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4.0),
      child: Row(
        children: [
          Icon(icon),
          const SizedBox(width: 8),
          Text(text),
        ],
      ),
    );
  }
}
 */