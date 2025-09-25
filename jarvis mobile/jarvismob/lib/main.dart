import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:jarvismob/pages/jarvis.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  // This widget is the root of your application.
  @override
  Widget build(BuildContext context) {
    SystemChrome.setSystemUIOverlayStyle(
      SystemUiOverlayStyle(
        statusBarColor: Colors.transparent, // easier than fromARGB
        statusBarIconBrightness: Brightness.light, // or Brightness.dark
        statusBarBrightness: Brightness.dark, // for iOS
      ),
    );
    return MaterialApp(
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple),
      ),
      home: Jarvis(),
    );
  }
}
