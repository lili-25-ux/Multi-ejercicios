package com.example.multi_ejercicios

import org.junit.Test
import org.junit.Assert.*
import kotlin.math.pow

class ExampleUnitTest {

    @Test
    fun testAreaYPerimetroCirculo() {
        val radio = 5.0
        val area = Math.PI * radio * radio
        val perimetro = 2 * Math.PI * radio
        assertEquals(78.5398, area, 0.001)
        assertEquals(31.4159, perimetro, 0.001)
    }

    @Test
    fun testAreaYPerimetroRectangulo() {
        val base = 4.0
        val altura = 6.0
        val area = base * altura
        val perimetro = 2 * (base + altura)
        assertEquals(24.0, area, 0.001)
        assertEquals(20.0, perimetro, 0.001)
    }

    @Test
    fun testConversorTemperatura() {
        // 0°C -> 32°F
        val celsius = 0.0
        val fahrenheit = (celsius * 9 / 5) + 32
        assertEquals(32.0, fahrenheit, 0.001)

        // 100°C -> 373.15K
        val kelvin = celsius + 273.15
        assertEquals(273.15, kelvin, 0.001)
    }

    @Test
    fun testTablaMultiplicar() {
        val num = 7
        val res = (1..10).map { num * it }
        assertEquals(listOf(7, 14, 21, 28, 35, 42, 49, 56, 63, 70), res)
    }

    @Test
    fun testCalculadoraIMC() {
        val peso = 70.0
        val alturaM = 1.75
        val imc = peso / (alturaM * alturaM)
        assertEquals(22.857, imc, 0.001)

        val categoria = when {
            imc < 18.5 -> "Bajo Peso"
            imc in 18.5..24.9 -> "Peso Normal (Saludable)"
            else -> "Sobrepeso"
        }
        assertEquals("Peso Normal (Saludable)", categoria)
    }

    @Test
    fun testNumerosPrimos() {
        fun esPrimo(numero: Int): Boolean {
            if (numero < 2) return false
            var i = 2
            while (i * i <= numero) {
                if (numero % i == 0) return false
                i++
            }
            return true
        }

        val primosHasta20 = (2..20).filter { esPrimo(it) }
        assertEquals(listOf(2, 3, 5, 7, 11, 13, 17, 19), primosHasta20)
    }

    @Test
    fun testInteresCompuesto() {
        val P = 1000.0
        val r = 0.05
        val n = 1
        val t = 2
        val montoFinal = P * (1 + (r / n)).pow(n * t)
        assertEquals(1102.50, montoFinal, 0.01)
    }

    @Test
    fun testConversorMonedas() {
        val montoUSD = 100.0
        val tasaEUR = 0.92
        val resultadoEUR = montoUSD * tasaEUR
        assertEquals(92.0, resultadoEUR, 0.001)
    }
}