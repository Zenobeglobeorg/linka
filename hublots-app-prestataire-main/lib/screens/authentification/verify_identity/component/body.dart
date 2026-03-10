import 'dart:io';

import 'package:hublots_prestataire/configuration.dart';
import 'package:hublots_prestataire/screens/add_service/description_service/components/background_add_service.dart';
import 'package:hublots_prestataire/screens/authentification/etape_authentification/components/step_authentification.dart';
import 'package:hublots_prestataire/screens/authentification/etape_authentification/etape_authenfication_screen.dart';
import 'package:hublots_prestataire/size_configuration.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_svg/svg.dart';
import 'package:image_picker/image_picker.dart';

import '../../../component/button_custom.dart';
import 'camera_file_box.dart';

class Body extends StatefulWidget {
  const Body({super.key});

  @override
  State<Body> createState() => _BodyState();
}

class _BodyState extends State<Body> {
  File? selectedImage;
  String? nameImg;

  File? _image;

  @override
  Widget build(BuildContext context) {
    return BackgroundAddService(
        widget: Padding(
      padding: EdgeInsets.only(
          left: getProportionateScreenWidth(20),
          right: getProportionateScreenWidth(20)),
      child: Column(
        children: [
          Padding(
              padding: EdgeInsets.only(
                  top: 10, right: getProportionateScreenWidth(660)),
              child: IconButton(
                  onPressed: () {
                    Navigator.pushNamed(
                        context, EtapeAuthentificationScreen.routeName);
                  },
                  icon: const Icon(Icons.arrow_back))),
          const EspaceMenuWidget(taille: 100),
          textPresentation(
              msg: 'Vérification de votre identité',
              fontWeight: FontWeight.w600,
              size: 24.12),
          Padding(
            padding: EdgeInsets.only(
                top: getProportionateScreenWidth(2),
                left: getProportionateScreenWidth(21),
                right: getProportionateScreenWidth(21)),
            child: textPresentation(
              msg: 'Vous aurez besoin d’un document attestant votre identité',
              fontWeight: FontWeight.w300,
              size: 11,
            ),
          ),
          const EspaceMenuWidget(taille: 50),
          const StepAuthentification(
              isChecked: true, test: 'Carte national d’identité'),
          Stack(
            children: [
              Padding(
                padding: EdgeInsets.only(left: getProportionateScreenWidth(50)),
                child: SvgPicture.asset("img/background_rect.svg"),
              ),
              InkWell(
                onTap: () {
                  showImagePickerOption(context);
                },
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    _image != null
                        ? Container(
                            width: 40,
                            height: 40,
                            decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(20)),
                            child: Image.file(_image!),
                          )
                        : SvgPicture.asset('img/icons8_identity_theft 1.svg'),
                    SizedBox(width: getProportionateScreenWidth(20)),
                    Container(
                      width: 100,
                      child: textPresentation(
                          msg: nameImg != null ? nameImg! : 'Inserez une image',
                          fontWeight: FontWeight.w400,
                          size: 10),
                    )
                  ],
                ),
              )
            ],
          ),
          const EspaceMenuWidget(),
          const StepAuthentification(
              isChecked: false, test: 'Recepisser d’identité'),
          const EspaceMenuWidget(),
          const StepAuthentification(
              isChecked: false, test: 'Passeport national'),
          const EspaceMenuWidget(),
          ButtomCustom(
              press: () => {}, msg: 'Continuer', isValided: _image != null)
        ],
      ),
    ));
  }

  void showImagePickerOption(BuildContext context) {
    showModalBottomSheet(
        backgroundColor: kprimaryColor,
        context: context,
        builder: (builder) {
          return CameraOrFiileBox(
            press1: () {
              pictureFromGallerieOrCamera(ImageSource.camera);
            },
            press2: () {
              pictureFromGallerieOrCamera(ImageSource.gallery);
            },
          );
        });
  }

//picture to take picture
  Future pictureFromGallerieOrCamera(ImageSource source) async {
    final pickedFile = await ImagePicker().pickImage(source: source);

    if (pickedFile != null) {
      setState(() {
        _image = File(pickedFile.path);
        nameImg = pickedFile.name;
      });

      Navigator.of(context).pop();
    } else {
      return;
    }
  }

  // //function to take picture with camera
  // Future pictureFromCamera() async {
  //   final returnImage =
  //       await ImagePicker().pickImage(source: ImageSource.camera);
  //   if (returnImage == null) return;
  //   setState(() {
  //     selectedImage = File(returnImage.path);
  //     nameImg = returnImage.name;
  //   });
  //   Navigator.of(context).pop();
  // }
}
