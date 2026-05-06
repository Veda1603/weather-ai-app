import { useState } from "react";

const [city, setCity] = useState("");
const [forecast, setForecast] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");