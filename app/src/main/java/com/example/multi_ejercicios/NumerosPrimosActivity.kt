package com.example.multi_ejercicios

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityNumerosPrimosBinding

class NumerosPrimosActivity : AppCompatActivity() {

    private lateinit var binding: ActivityNumerosPrimosBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityNumerosPrimosBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        binding.btnGenerar.setOnClickListener {
            generarPrimos()
        }
    }

    private fun generarPrimos() {
        val limiteStr = binding.etLimite.text.toString()
        val limite = limiteStr.toIntOrNull()

        if (limite == null || limite < 2) {
            Toast.makeText(this, "Por favor ingrese un número límite entero mayor o igual a 2", Toast.LENGTH_SHORT).show()
            return
        }

        val primos = mutableListOf<Int>()
        for (num in 2..limite) {
            if (esPrimo(num)) {
                primos.add(num)
            }
        }

        binding.tvConteo.text = "Números primos hasta $limite (${primos.size} encontrados):"
        binding.tvListaPrimos.text = primos.joinToString(", ")
        binding.cardResultado.visibility = View.VISIBLE
    }

    private fun esPrimo(numero: Int): Boolean {
        if (numero < 2) return false
        var i = 2
        while (i * i <= numero) {
            if (numero % i == 0) return false
            i++
        }
        return true
    }
}