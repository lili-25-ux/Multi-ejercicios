package com.example.multi_ejercicios

import android.os.Bundle
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.multi_ejercicios.databinding.ActivityAreaPerimetroBinding

class AreaPerimetroActivity : AppCompatActivity() {

    private lateinit var binding: ActivityAreaPerimetroBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityAreaPerimetroBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        binding.toolbar.setNavigationOnClickListener { finish() }

        binding.rgFiguras.setOnCheckedChangeListener { _, checkedId ->
            when (checkedId) {
                R.id.rbCirculo -> {
                    binding.tvLabelCampo1.text = "Radio (r):"
                    binding.tvLabelCampo2.visibility = View.GONE
                    binding.etCampo2.visibility = View.GONE
                    binding.tvLabelCampo3.visibility = View.GONE
                    binding.etCampo3.visibility = View.GONE
                }
                R.id.rbRectangulo -> {
                    binding.tvLabelCampo1.text = "Base (b):"
                    binding.tvLabelCampo2.text = "Altura (h):"
                    binding.tvLabelCampo2.visibility = View.VISIBLE
                    binding.etCampo2.visibility = View.VISIBLE
                    binding.tvLabelCampo3.visibility = View.GONE
                    binding.etCampo3.visibility = View.GONE
                }
                R.id.rbTriangulo -> {
                    binding.tvLabelCampo1.text = "Base (b) / Lado A:"
                    binding.tvLabelCampo2.text = "Altura (h) / Lado B:"
                    binding.tvLabelCampo3.text = "Lado C (Triángulo):"
                    binding.tvLabelCampo2.visibility = View.VISIBLE
                    binding.etCampo2.visibility = View.VISIBLE
                    binding.tvLabelCampo3.visibility = View.VISIBLE
                    binding.etCampo3.visibility = View.VISIBLE
                }
            }
            binding.cardResultado.visibility = View.GONE
        }

        binding.btnCalcular.setOnClickListener {
            calcularAreaYPerimetro()
        }
    }

    private fun calcularAreaYPerimetro() {
        val val1 = binding.etCampo1.text.toString().toDoubleOrNull()
        if (val1 == null || val1 <= 0) {
            Toast.makeText(this, "Por favor ingrese una medida válida en el primer campo", Toast.LENGTH_SHORT).show()
            return
        }

        var area = 0.0
        var perimetro = 0.0

        when (binding.rgFiguras.checkedRadioButtonId) {
            R.id.rbCirculo -> {
                val r = val1
                area = Math.PI * r * r
                perimetro = 2 * Math.PI * r
            }
            R.id.rbRectangulo -> {
                val val2 = binding.etCampo2.text.toString().toDoubleOrNull()
                if (val2 == null || val2 <= 0) {
                    Toast.makeText(this, "Por favor ingrese la altura del rectángulo", Toast.LENGTH_SHORT).show()
                    return
                }
                area = val1 * val2
                perimetro = 2 * (val1 + val2)
            }
            R.id.rbTriangulo -> {
                val val2 = binding.etCampo2.text.toString().toDoubleOrNull()
                val val3 = binding.etCampo3.text.toString().toDoubleOrNull()
                if (val2 == null || val2 <= 0 || val3 == null || val3 <= 0) {
                    Toast.makeText(this, "Por favor ingrese todas las medidas del triángulo", Toast.LENGTH_SHORT).show()
                    return
                }
                area = (val1 * val2) / 2.0
                perimetro = val1 + val2 + val3
            }
        }

        binding.tvArea.text = String.format("Área: %.2f u²", area)
        binding.tvPerimetro.text = String.format("Perímetro: %.2f u", perimetro)
        binding.cardResultado.visibility = View.VISIBLE
    }
}