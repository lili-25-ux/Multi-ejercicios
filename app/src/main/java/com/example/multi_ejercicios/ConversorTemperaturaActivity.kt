package com.example.multi_ejercicios

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityConversorTemperaturaBinding

class ConversorTemperaturaActivity : AppCompatActivity() {

    private lateinit var binding: ActivityConversorTemperaturaBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityConversorTemperaturaBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        binding.btnConvertir.setOnClickListener {
            convertirTemperatura()
        }
    }

    private fun convertirTemperatura() {
        val valorStr = binding.etValor.text.toString()
        val temp = valorStr.toDoubleOrNull()
        if (temp == null) {
            Toast.makeText(this, "Ingrese una temperatura válida", Toast.LENGTH_SHORT).show()
            return
        }

        val posicion = binding.spConversion.selectedItemPosition
        var resultado = 0.0
        var unidad = ""

        when (posicion) {
            0 -> { // Celsius -> Fahrenheit
                resultado = (temp * 9 / 5) + 32
                unidad = "°F"
            }
            1 -> { // Fahrenheit -> Celsius
                resultado = (temp - 32) * 5 / 9
                unidad = "°C"
            }
            2 -> { // Celsius -> Kelvin
                resultado = temp + 273.15
                unidad = "K"
            }
            3 -> { // Kelvin -> Celsius
                resultado = temp - 273.15
                unidad = "°C"
            }
            4 -> { // Fahrenheit -> Kelvin
                resultado = (temp - 32) * 5 / 9 + 273.15
                unidad = "K"
            }
            5 -> { // Kelvin -> Fahrenheit
                resultado = (temp - 273.15) * 9 / 5 + 32
                unidad = "°F"
            }
        }

        binding.tvResultado.text = String.format("%.2f %s", resultado, unidad)
        binding.cardResultado.visibility = View.VISIBLE
    }
}