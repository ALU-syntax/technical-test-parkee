package com.technicaltest.parkee.vehicletype;

import com.technicaltest.parkee.ApiResponse;
import com.technicaltest.parkee.vehicletype.dto.VehicleTypeReq;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehicle-types")
@RequiredArgsConstructor
public class VehicleTypeController {
    private final VehicleTypeService service;

    @GetMapping
    public Page<VehicleType> list(Pageable pageable){ return service.list(pageable); }

    @GetMapping("/list")
    public List<VehicleType> getAllVehicle() {
        return service.getAll();
    }

    @PostMapping
    public ApiResponse<VehicleType> create(@Valid @RequestBody VehicleTypeReq req){
        return new ApiResponse<>("created", service.create(req));
    }

    @GetMapping("/{id}")
    public VehicleType get(@PathVariable Long id){ return service.get(id); }

    @PutMapping("/{id}")
    public ApiResponse<VehicleType> update(@PathVariable Long id, @Valid @RequestBody VehicleTypeReq req){
        return new ApiResponse<>("updated", service.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id){
        service.delete(id);
        return new ApiResponse<>("deleted", null);
    }
}