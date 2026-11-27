package com.example.multi_ejercicios

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)

        // Listeners para cada ejercicio
        binding.cardEx1.setOnClickListener {
            startActivity(Intent(this, AreaPerimetroActivity::class.java))
        }
        binding.cardEx2.setOnClickListener {
            startActivity(Intent(this, ConversorTemperaturaActivity::class.java))
        }
        binding.cardEx3.setOnClickListener {
            startActivity(Intent(this, TablaMultiplicarActivity::class.java))
        }
        binding.cardEx4.setOnClickListener {
            startActivity(Intent(this, CalculadoraImcActivity::class.java))
        }
        binding.cardEx5.setOnClickListener {
            startActivity(Intent(this, NumerosPrimosActivity::class.java))
        }
        binding.cardEx6.setOnClickListener {
            startActivity(Intent(this, AdivinaNumeroActivity::class.java))
        }
        binding.cardEx7.setOnClickListener {
            startActivity(Intent(this, InteresCompuestoActivity::class.java))
        }
        binding.cardEx8.setOnClickListener {
            startActivity(Intent(this, ConversorMonedasActivity::class.java))
        }
    }
}