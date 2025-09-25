import 'package:flutter/material.dart';
import 'package:jarvismob/controller/waveform_controller.dart';
import 'package:widget_and_text_animator/widget_and_text_animator.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:siri_wave/siri_wave.dart';

void main() {
  runApp(const MaterialApp(home: Jarvis(), debugShowCheckedModeBanner: false));
}

class Jarvis extends StatefulWidget {
  const Jarvis({super.key});

  @override
  State<Jarvis> createState() => _JarvisState();
}

bool isBloob = true ;
class _JarvisState extends State<Jarvis> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color.fromARGB(255, 6, 2, 40),
      body: SafeArea(
        child: isBloob ? Center(
          child: Column(
            children: [
              const SizedBox(height: 60),
               Text(
                "Hi 👋 Susant",
                style: GoogleFonts.shareTech(
                  textStyle: const TextStyle(
                    color: Colors.white,
                    letterSpacing: .2,
                    fontSize: 30,
                  ),
                ),
              ),
              const SizedBox(height: 20),
              Text(
                "How can I help you?",
                style: GoogleFonts.rajdhani(
                  color: Colors.cyan,
                  letterSpacing: .5 ,
                  fontWeight: FontWeight.w600,
                  fontSize: 35,



                ),
              ),
              SizedBox(height: 30),
            ClipRect(
              child: GestureDetector(
                onTap: () => {
                  setState(() {
                    isBloob = false;
                  })
                },
                child: Image.asset("assets/gif/jarvis.gif"))),

              TextAnimatorSequence(
                loop: true,
                children: [
                  TextAnimator(
                    "J.A.R.V.I.S",
                    style: GoogleFonts.comfortaa(
                      textStyle: const TextStyle(
                        color: Colors.white ,
                        fontSize: 40,

                      )
                    ),
                  atRestEffect: WidgetRestingEffects.pulse(),
                  ),
                ],
              ),
            ],
          ),
        ):Center(child: Text("Hello World"),),
      ),

      bottomNavigationBar:! isBloob ? Padding(padding: EdgeInsets.only(
        bottom: 2,
      ),
      child: BottomAppBar(
        color: Colors.transparent,
        child: Padding(padding: const EdgeInsets.all(2),
        child: SiriWaveform.ios9(
          controller: WaveformController().controller,
          options: const IOS9SiriWaveformOptions(
            height: 300,
            width: 400,
            
          ),
        ),),
      ),
      ):null,
    );
  }
}
