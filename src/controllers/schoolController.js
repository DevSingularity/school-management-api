import { pool } from "../config/db.js";
import { haversineDistance } from "../utils/distance.js";

// POST /addSchool
const addSchool = async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    // Check for duplicate school name + address combination
    const [existing] = await pool.execute(
      "SELECT id FROM schools WHERE name = ? AND address = ?",
      [name.trim(), address.trim()]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: "A school with this name and address already exists",
      });
    }

    const [result] = await pool.execute(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name.trim(), address.trim(), parseFloat(latitude), parseFloat(longitude)]
    );

    return res.status(201).json({
      success: true,
      message: "School added successfully",
      data: {
        id: result.insertId,
        name: name.trim(),
        address: address.trim(),
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      },
    });
  } catch (error) {
    console.error("addSchool error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// GET /listSchools
const listSchools = async (req, res) => {
  try {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);

    const [schools] = await pool.execute(
      "SELECT id, name, address, latitude, longitude FROM schools"
    );

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No schools found",
        data: [],
      });
    }

    // Attach distance to each school, then sort ascending
    const schoolsWithDistance = schools.map((school) => ({
      ...school,
      distance_km: haversineDistance(
        userLat,
        userLon,
        school.latitude,
        school.longitude
      ),
    }));

    schoolsWithDistance.sort((a, b) => a.distance_km - b.distance_km);

    return res.status(200).json({
      success: true,
      message: `${schoolsWithDistance.length} school(s) found`,
      user_location: { latitude: userLat, longitude: userLon },
      data: schoolsWithDistance,
    });
  } catch (error) {
    console.error("listSchools error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { addSchool, listSchools };
