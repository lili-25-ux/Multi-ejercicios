package com.example.multi_ejercicios

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityInteresCompuestoBinding
import kotlin.math.pow

class InteresCompuestoActivity : AppCompatActivity() {

    private lateinit var binding: ActivityInteresCompuestoBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityInteresCompuestoBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        binding.btnCalcular.setOnClickListener {
            calcularInteresCompuesto()
        }
    }

    private fun calcularInteresCompuesto() {
        val capital = binding.etCapital.text.toString().toDoubleOrNull()
        val tasaPorcentaje = binding.etTasa.text.toString().toDoubleOrNull()
        val anios = binding.etTiempo.text.toString().toIntOrNull()

        if (capital == null || capital <= 0 || tasaPorcentaje == null || tasaPorcentaje < 0 || anios == null || anios <= 0) {
            Toast.makeText(this, "Por favor ingrese capital, tasa y período válidos", Toast.LENGTH_SHORT).show()
            return
        }

        // Frecuencia n según spinner: 0->Anual (1), 1->Semestral (2), 2->Trimestral (4), 3->Mensual (12)
        val n = when (binding.spFrecuencia.selectedItemPosition) {
            0 -> 1
            1 -> 2
            2 -> 4
            3 -> 12
            else -> 1
        }

        val r = tasaPorcentaje / 100.0
        val montoFinal = capital * (1 + (r / n)).pow(n * anios)
        val interesTotal = montoFinal - capital

        binding.tvMontoFinal.text = String.format("Monto Final: $%.2f USD", montoFinal)
        binding.tvInteresGanado.text = String.format("Interés total generado: $%.2f USD", interesTotal)

        val desgloseBuilder = StringBuilder()
        for (year in 1..anios) {
            val montoAño = capital * (1 + (r / n)).pow(n * year)
            val interesAño = montoAño - capital
            desgloseBuilder.append(String.format("Año %d: $%.2f USD (Interés acum: $%.2f USD)\n", year, montoAño, interesAño))
        }

        binding.tvDesglose.text = desgloseBuilder.toString().trimEnd()
        binding.cardResultado.visibility = View.VISIBLE
    }
}