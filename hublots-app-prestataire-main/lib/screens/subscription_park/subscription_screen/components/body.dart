import 'package:hublots_prestataire/configuration.dart';
import 'package:hublots_prestataire/controller/service.dart';
import 'package:flutter/material.dart';
import 'package:hublots_prestataire/controller/subscription_plan.dart';

import '../../../home_screen/components/hublo_text_widget.dart';
import 'subscription_pack.dart';

class Body extends StatefulWidget {
  const Body({super.key});

  @override
  State<Body> createState() => _BodyState();
}

class _BodyState extends State<Body> {
  HublotProviderApiApi hublotProviderApiApi = HublotProviderApiApi();
  List<SubscriptionPlan> subscriptionPlans = [
    SubscriptionPlan(
      title: 'Free',
      color: Color.fromRGBO(105, 105, 105, 1),
      services: 3,
      offres: 3,
      commission: 0.15,
      transactions: 3,
      promotions: 0,
      assistance24h24: false,
      packActif: true,
      prix: 0, // Free
    ),
    SubscriptionPlan(
      title: 'Extra',
      color: Colors.teal[400]!,
      services: 10,
      offres: 10,
      commission: 0.10,
      transactions: 25,
      promotions: 2,
      assistance24h24: true,
      packActif: false,
      prix: 27800,
    ),
    SubscriptionPlan(
      title: 'Premium',
      color: Colors.amber,
      services: 100, // Represent unlimited as a large number
      offres: 100,
      commission: 0.05,
      transactions: 100,
      promotions: 100,
      assistance24h24: true,
      packActif: false,
      prix: 99400,
    ),
  ];
  @override
  void initState() {
    super.initState();
    //
  }

  @override
  Widget build(BuildContext context) {
    return
        //  ListView.builder(

        //     itemCount: subscriptionPlans.length,
        //     itemBuilder: (context, index) {
        //       return SubscriptionCard(plan: subscriptionPlans[index]);
        //     });
        SafeArea(
      child: Column(
        children: [
          const Center(
            child: HublotTextWigdet(),
          ),
          const EspaceMenuWidget(),
          textPresentation(
              msg: "Pack d’abonnements", fontWeight: FontWeight.bold, size: 30),
          textPresentation(
              msg: """Choisissez le pack qui vous correspond
afin de beneficier de ses privileges""",
              fontWeight: FontWeight.normal,
              size: 16),
          const EspaceMenuWidget(taille: 40),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: List.generate(subscriptionPlans.length,
                  (index) => SubscriptionCard(plan: subscriptionPlans[index])),
            ),
          ),
        ],
      ),
    );
  }
}
