package com.example.multi_ejercicios

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityTablaMultiplicarBinding

class TablaMultiplicarActivity : AppCompatActivity() {

    private lateinit var binding: ActivityTablaMultiplicarBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityTablaMultiplicarBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        binding.btnGenerar.setOnClickListener {
            generarTabla()
        }
    }

    private fun generarTabla() {
        val numStr = binding.etNumero.text.toString()
        val num = numStr.toIntOrNull()
        if (num == null) {
            Toast.makeText(this, "Por favor ingrese un número entero válido", Toast.LENGTH_SHORT).show()
            return
        }

        val builder = StringBuilder()
        for (i in 1..10) {
            val producto = num * i
            builder.append("$num  ×  $i  =  $producto\n")
        }

        binding.tvTituloTabla.text = "Tabla del $num"
        binding.tvTabla.text = builder.toString().trimEnd()
        binding.cardResultado.visibility = View.VISIBLE
    }
}