package com.example.multi_ejercicios

import android.graphics.Color
import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityCalculadoraImcBinding

class CalculadoraImcActivity : AppCompatActivity() {

    private lateinit var binding: ActivityCalculadoraImcBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityCalculadoraImcBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        binding.btnCalcular.setOnClickListener {
            calcularIMC()
        }
    }

    private fun calcularIMC() {
        val peso = binding.etPeso.text.toString().toDoubleOrNull()
        val alturaCm = binding.etAltura.text.toString().toDoubleOrNull()

        if (peso == null || peso <= 0 || alturaCm == null || alturaCm <= 0) {
            Toast.makeText(this, "Por favor ingrese un peso y una altura válidos", Toast.LENGTH_SHORT).show()
            return
        }

        val alturaM = alturaCm / 100.0
        val imc = peso / (alturaM * alturaM)

        val (categoria, consejo, colorHex) = when {
            imc < 18.5 -> Triple(
                "Bajo Peso",
                "Se recomienda consultar con un profesional de la salud o nutricionista para alcanzar un peso adecuado.",
                "#2196F3"
            )
            imc in 18.5..24.9 -> Triple(
                "Peso Normal (Saludable)",
                "¡Excelente! Tu peso está en el rango saludable. Mantén una dieta equilibrada y ejercicio regular.",
                "#4CAF50"
            )
            imc in 25.0..29.9 -> Triple(
                "Sobrepeso",
                "Estás por encima del peso recomendado. Se aconseja incorporar actividad física e higiene alimentaria.",
                "#FF9800"
            )
            imc in 30.0..34.9 -> Triple(
                "Obesidad Grado I",
                "Riesgo moderado para la salud. Es altamente recomendable consultar con un médico especialista.",
                "#FF5722"
            )
            imc in 35.0..39.9 -> Triple(
                "Obesidad Grado II",
                "Riesgo elevado. Requiere atención médica para establecer un plan de control de peso integral.",
                "#F44336"
            )
            else -> Triple(
                "Obesidad Grado III",
                "Riesgo muy alto. Es prioritaria la valoración médica especializada.",
                "#D32F2F"
            )
        }

        binding.tvImcValor.text = String.format("%.1f", imc)
        binding.tvImcCategoria.text = categoria
        binding.tvImcCategoria.setBackgroundColor(Color.parseColor(colorHex))
        binding.tvImcConsejo.text = consejo

        binding.cardResultado.visibility = View.VISIBLE
    }
}