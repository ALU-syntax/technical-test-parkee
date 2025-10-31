package com.technicaltest.parkee.vehicletype;

import com.technicaltest.parkee.vehicletype.dto.VehicleTypeReq;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VehicleTypeService {
    private final VehicleTypeRepository repo;

    public Page<VehicleType> list(Pageable pageable) { return repo.findAll(pageable); }

    public VehicleType create(VehicleTypeReq req) {
        repo.findByNameIgnoreCase(req.getName()).ifPresent(v -> { throw new IllegalArgumentException("Vehicle type name exists"); });
        VehicleType vt = VehicleType.builder()
                .name(req.getName().trim())
                .pricePerHour(req.getPricePerHour())
                .status(req.getStatus()==null || req.getStatus())
                .build();
        return repo.save(vt);
    }

    public List<VehicleType> getAll() {
        return repo.findAll();
    }

    public VehicleType get(Long id) { return repo.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Not found")); }

    public VehicleType update(Long id, VehicleTypeReq req) {
        VehicleType vt = get(id);
        repo.findByNameIgnoreCase(req.getName()).ifPresent(other -> {
            if (!other.getId().equals(id)) throw new IllegalArgumentException("Name already in use");
        });
        vt.setName(req.getName().trim());
        vt.setPricePerHour(req.getPricePerHour());
        if (req.getStatus()!=null) vt.setStatus(req.getStatus());
        return repo.save(vt);
    }

    public void delete(Long id) { repo.deleteById(id); }

}