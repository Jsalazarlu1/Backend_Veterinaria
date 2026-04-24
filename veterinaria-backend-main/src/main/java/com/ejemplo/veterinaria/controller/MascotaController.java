
package com.ejemplo.veterinaria.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.ejemplo.veterinaria.model.Mascota;
import com.ejemplo.veterinaria.repository.MascotaRepository;

@RestController
@RequestMapping("/mascotas")
@CrossOrigin(origins = "*")
public class MascotaController {

    @Autowired
    private MascotaRepository repo;

    // 🔍 LISTAR
    @GetMapping
    public List<Mascota> listar() {
        return repo.findAll();
    }

    // 💾 GUARDAR
    @PostMapping
    public Mascota guardar(@RequestBody Mascota m) {
        return repo.save(m);
    }

    // 🔍 BUSCAR POR ID
    @GetMapping("/{id}")
    public Mascota buscar(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }

    // ✏️ ACTUALIZAR
    @PutMapping("/{id}")
    public Mascota actualizar(@PathVariable Long id, @RequestBody Mascota m) {
        m.setId(id);
        return repo.save(m);
    }

    // ❌ ELIMINAR
    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        repo.deleteById(id);
    }
}