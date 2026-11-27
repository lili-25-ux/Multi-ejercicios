package com.example.multi_ejercicios

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityAdivinaNumeroBinding
import kotlin.random.Random

class AdivinaNumeroActivity : AppCompatActivity() {

    private lateinit var binding: ActivityAdivinaNumeroBinding
    private var numeroSecreto = 0
    private var intentosCount = 0
    private var juegoTerminado = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityAdivinaNumeroBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        iniciarNuevoJuego()

        binding.btnAdivinar.setOnClickListener {
            evaluarIntento()
        }

        binding.btnReiniciar.setOnClickListener {
            iniciarNuevoJuego()
        }
    }

    private fun iniciarNuevoJuego() {
        numeroSecreto = Random.nextInt(1, 101)
        intentosCount = 0
        juegoTerminado = false

        binding.tvIntentos.text = "Intentos realizados: 0"
        binding.tvPista.text = "¡Ingresa un número para empezar!"
        binding.etIntento.setText("")
        binding.btnAdivinar.isEnabled = true
    }

    private fun evaluarIntento() {
        if (juegoTerminado) {
            Toast.makeText(this, "El juego ha terminado. Presiona 'Nuevo Juego' para volver a jugar.", Toast.LENGTH_SHORT).show()
            return
        }

        val intentoStr = binding.etIntento.text.toString()
        val intento = intentoStr.toIntOrNull()

        if (intento == null || intento !in 1..100) {
            Toast.makeText(this, "Por favor ingrese un número entero entre 1 y 100", Toast.LENGTH_SHORT).show()
            return
        }

        intentosCount++
        binding.tvIntentos.text = "Intentos realizados: $intentosCount"

        when {
            intento < numeroSecreto -> {
                binding.tvPista.text = "💡 ¡El número secreto es MAYOR que $intento!"
            }
            intento > numeroSecreto -> {
                binding.tvPista.text = "💡 ¡El número secreto es MENOR que $intento!"
            }
            else -> {
                juegoTerminado = true
                binding.tvPista.text = "🎉 ¡FELICIDADES!\nAdivinaste el número secreto ($numeroSecreto) en $intentosCount intentos."
                binding.btnAdivinar.isEnabled = false
            }
        }

        binding.etIntento.setText("")
    }
}