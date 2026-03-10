import 'package:flutter/foundation.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:hublots_prestataire/configuration.dart';
import 'package:hublots_prestataire/controller/subscription_plan.dart';
import 'package:flutter/material.dart';
import 'package:hublots_prestataire/screens/description_service/components/custom_widget.dart';

class SubscriptionCard extends StatefulWidget {
  final SubscriptionPlan plan;

  const SubscriptionCard({Key? key, required this.plan}) : super(key: key);

  @override
  State<SubscriptionCard> createState() => _SubscriptionCardState();
}

class _SubscriptionCardState extends State<SubscriptionCard> {
  bool isSelected = false;
  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () {
        setState(() {
          isSelected = !isSelected;
        });
      },
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Stack(children: [
          Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              BoxTop(
                name: widget.plan.title,
                color: widget.plan.color,
              ),
              const SizedBox(height: 16),
              Padding(
                padding: const EdgeInsets.only(right: 70),
                child: _buildFeatureRow(
                    "img/service-icon.svg", '${widget.plan.services} services'),
              ),
              Padding(
                padding: const EdgeInsets.only(right: 90),
                child: _buildFeatureRow(
                    "img/offre-icon.svg", '${widget.plan.offres} offres'),
              ),
              Padding(
                padding: const EdgeInsets.only(right: 10),
                child: _buildFeatureRow("img/commission-icon.svg",
                    '${(widget.plan.commission * 100).toInt()}% commissions'),
              ),
              Padding(
                padding: const EdgeInsets.only(right: 40),
                child: _buildFeatureRow("img/transaction-icon.svg",
                    '${widget.plan.transactions} transactions'),
              ),
              Padding(
                padding: const EdgeInsets.only(right: 40),
                child: _buildFeatureRow("img/offre-icon.svg",
                    '${widget.plan.promotions} promotions'),
              ),
              _buildFeatureRow(
                  "img/offre-icon.svg",
                  widget.plan.assistance24h24
                      ? 'Assistance 24h/24'
                      : 'Assistance limitée'),
              const SizedBox(height: 24),
              BoxBottom(
                message: widget.plan.packActif ? 'Pack actif' : 'Pack inactif',
                color: widget.plan.packActif
                    ? kCategoriecolor
                    : const Color.fromRGBO(100, 100, 100, 0.2),
              ),
              const SizedBox(height: 16),
              if (widget.plan.prix != null)
                Column(
                  children: [
                    textPresentation(
                      msg: 'Frais de souscription :',
                      size: 20,
                      fontWeight: FontWeight.w700,
                    ),
                    textPresentation(
                        msg: '${widget.plan.prix} fcfa',
                        size: 40,
                        fontWeight: FontWeight.w700,
                        color: isSelected
                            ? const Color.fromRGBO(10, 17, 40, 1)
                            : const Color.fromRGBO(10, 17, 40, 0.4)),
                            

                            //
                            // 
                          


                  ],
                ),
            ],
          ),
          Container(
            width: 271,
            height: 330,
            decoration: isSelected
                ? const BoxDecoration(color: Color.fromRGBO(0, 161, 118, 0.579))
                : null,
          ),
        ]),
      ),
    );
  }

  Widget _buildFeatureRow(String icon, String texta) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceAround,
        children: [
          SvgPicture.asset(icon),
          const SizedBox(width: 10),
          textPresentation(msg: texta, fontWeight: FontWeight.w700, size: 20),
        ],
      ),
    );
  }
}

class BoxTop extends StatefulWidget {
  const BoxTop({
    super.key,
    required this.name,
    required this.color,
  });

  final String name;
  final Color color;

  @override
  State<BoxTop> createState() => _BoxTopState();
}

class _BoxTopState extends State<BoxTop> {
  @override
  Widget build(BuildContext context) {
    return ClipPath(
      clipper: TCustomWidget(),
      child: Container(
        width: 271,
        height: 49,
        decoration: BoxDecoration(
          color: widget.color,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(10.0)),
          // BorderRadius.only(
          //   topLeft: Radius.circular(getProportionateScreenWidth(20)),
          //   topRight: Radius.circular(getProportionateScreenWidth(20)),
          //)
        ),
        child: Padding(
          padding: const EdgeInsets.only(top: 12),
          child: textPresentation(
              msg: widget.name,
              fontWeight: FontWeight.bold,
              size: 20,
              color: Colors.white),
        ),
      ),
    );
  }
}

class BoxBottom extends StatelessWidget {
  const BoxBottom({
    super.key,
    required this.message,
    required this.color,
  });

  final String message;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 271,
      height: 49,
      decoration: BoxDecoration(
          color: color, //,
          borderRadius: const BorderRadius.only(
            bottomLeft: Radius.circular(20),
            bottomRight: Radius.circular(20),
          )),
      child: Padding(
        padding: const EdgeInsets.only(top: 12),
        child: textPresentation(
            msg: message,
            fontWeight: FontWeight.bold,
            size: 20,
            color: Colors.white),
      ),
    );
  }
}

class CustomClipperWithEdges extends CustomClipper<Path> {
  @override
  Path getClip(Size size) {
    Path path = Path();
    double h = size.height;
    double w = size.width;
    path.lineTo(0, h); //point 1
    path.lineTo(w, h); //point 2
    path.lineTo(w, 0); //point 3
    path.close();

    return path;
  }

  @override
  bool shouldReclip(CustomClipper<Path> oldClipper) => false;
}
