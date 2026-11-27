package com.example.multi_ejercicios

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityConversorMonedasBinding

class ConversorMonedasActivity : AppCompatActivity() {

    private lateinit var binding: ActivityConversorMonedasBinding

    // Tasas relativas a USD (Base: 1.0 USD)
    private val tasasUSD = mapOf(
        0 to 1.0,      // USD
        1 to 0.92,     // EUR
        2 to 0.79,     // GBP
        3 to 17.50,    // MXN
        4 to 4150.0    // COP
    )

    private val nombresMonedas = arrayOf("USD ($)", "EUR (€)", "GBP (£)", "MXN ($)", "COP ($)")
    private val simbolosMonedas = arrayOf("$", "€", "£", "$ MXN", "$ COP")

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityConversorMonedasBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        binding.btnConvertir.setOnClickListener {
            convertirMonedas()
        }
    }

    private fun convertirMonedas() {
        val monto = binding.etMonto.text.toString().toDoubleOrNull()
        if (monto == null || monto <= 0) {
            Toast.makeText(this, "Por favor ingrese un monto válido", Toast.LENGTH_SHORT).show()
            return
        }

        val idxOrigen = binding.spOrigen.selectedItemPosition
        val idxDestino = binding.spDestino.selectedItemPosition

        val tasaOrigen = tasasUSD[idxOrigen] ?: 1.0
        val tasaDestino = tasasUSD[idxDestino] ?: 1.0

        // Convertir monto a USD base
        val montoUSD = monto / tasaOrigen
        val resultadoDestino = montoUSD * tasaDestino

        binding.tvResultadoPrincipal.text = String.format("%.2f %s = %.2f %s",
            monto, simbolosMonedas[idxOrigen], resultadoDestino, simbolosMonedas[idxDestino])

        // Mostrar equivalencias en las 5 monedas
        val builder = StringBuilder()
        for (i in 0..4) {
            val tasa = tasasUSD[i] ?: 1.0
            val valMoneda = montoUSD * tasa
            builder.append(String.format("• %s:  %.2f\n", nombresMonedas[i], valMoneda))
        }

        binding.tvTodasLasMonedas.text = builder.toString().trimEnd()
        binding.cardResultado.visibility = View.VISIBLE
    }
}