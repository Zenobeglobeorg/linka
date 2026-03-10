import 'package:flutter/material.dart';
import 'package:hublots_prestataire/screens/home_screen/home_screen.dart';
import 'package:hublots_prestataire/screens/subscription_park/subscription_screen/subscription_screen.dart';

import 'screens/add_service/description_service/description_screen.dart';
import 'screens/add_service/detail_offer/detail_offer_screen.dart';
import 'screens/add_service/service_offer/service_offer_screen.dart';
import 'screens/authentification/code_phone_screen/code_phone_screen.dart';
import 'screens/authentification/etape_authentification/etape_authenfication_screen.dart';
import 'screens/authentification/login_screen/login_screen.dart';
import 'screens/authentification/phone_number_screen/phone_number_screen.dart';
import 'screens/authentification/verify_identity/verify_identity_screen.dart';
import 'screens/blot_preview_screen/blot_preview_screen.dart';
import 'screens/blot_screen/blot_screen.dart';
import 'screens/description_service/description_service_screen.dart';
import 'screens/presentation_screens/presention_screen.dart';

final Map<String, WidgetBuilder> route = {
  PresentationScreen.routeName: (context) => const PresentationScreen(),
  LoginScreen.routeName: (context) => const LoginScreen(),
  HomeScreen.routeName: (context) => const HomeScreen(),
  DescriptionScreen.routeName: (context) => const DescriptionScreen(),
  ServiceOfferScreen.routeName: (context) => const ServiceOfferScreen(),
  DetailOfferScreen.routeName: (context) => const DetailOfferScreen(),
  DescriptionService.routeName: (context) => const DescriptionService(),
  BlotScreen.routeName: (context) => const BlotScreen(),
  BlotPreviewScrenn.routeName: (context) => const BlotPreviewScrenn(),
  PhoneNumberScreen.routeName: (context) => const PhoneNumberScreen(),
  EtapeAuthentificationScreen.routeName: (context) =>
      const EtapeAuthentificationScreen(),
  VerifyIdentityScreen.routeName: (context) => const VerifyIdentityScreen(),
  SubscriptionScreen.routeName: (context) => const SubscriptionScreen()
};
