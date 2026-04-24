package com.ejemplo.veterinaria.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ejemplo.veterinaria.model.Mascota;

public interface MascotaRepository extends JpaRepository<Mascota, Long> {
}