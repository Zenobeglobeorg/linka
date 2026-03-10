final class User {
  User({
    required this.fullname,
    required this.id,
    required this.isOnline,
    required this.phoneNumber,
    this.email,
    this.accessToken,
    required this.createdAt,
    required this.password,
  });

  final String fullname;
  final String id;
  final bool isOnline;
  final String phoneNumber;
  final String? email;
  final String? accessToken;
  final DateTime createdAt;
  final String password;

  Map<String, dynamic> toMap() {
    return <String, dynamic>{
      'fullname': fullname,
      'id': id,
      'isOnline': isOnline,
      'phoneNumber': phoneNumber,
      "email": email,
      "accessToken": accessToken,
      "createdAt": createdAt.millisecondsSinceEpoch,
      "password": password,
    };
  }

  factory(Map<String, dynamic> map) {
    return User(
      fullname: map['fullname'] as String,
      id: map['id'] as String,
      isOnline: map['isOnline'] as bool,
      phoneNumber: map['phoneNumber'] as String,
      email: map["email"],
      accessToken: map["accessToken"],
      createdAt: map["createdAt"] != null
          ? DateTime.fromMillisecondsSinceEpoch(map["createdAt"] as int)
          : DateTime.now(),
      password: map["password"] as String,
    );
  }

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      fullname: json['fullname'] as String,
      id: json['id'] as String,
      isOnline: json['isOnline'] as bool,
      phoneNumber: json['phoneNumber'] as String,
      email: json["email"],
      accessToken: json["accessToken"],
      createdAt: json["createdAt"] != null
          ? DateTime.fromMillisecondsSinceEpoch(json["createdAt"] as int)
          : DateTime.now(),
      password: json["password"] as String,
    );
  }

  factory User.empty() {
    return User(
      fullname: '',
      id: '',
      isOnline: false,
      phoneNumber: '',
      createdAt: DateTime.now(),
      password: '',
    );
  }

  factory User.copyWith(User user) {
    return User(
      fullname: user.fullname,
      id: user.id,
      isOnline: user.isOnline,
      phoneNumber: user.phoneNumber,
      createdAt: user.createdAt,
      password: user.password,
    );
  }

  Map<String, dynamic> authCredentiel(User user) {
    return {
      'email': user.email,
      'password': user.password,
    };
  }

  bool isSamePhoneNumber(String otherPhoneNumber) {
    return phoneNumber == otherPhoneNumber;
  }

  String get phoneNumberWithoutPlus => phoneNumber.substring(1);
}
