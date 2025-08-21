import { useState } from "react";
import { ScrollView, View, Text, TextInput, Button, Alert } from "react-native";
import Actividad from "./Actividad";

export type ActividadType = {
  id: string;
  descripcion: string;
  completado: boolean;
};

export default function Actividades() {
  const [actividades, setActividades] = useState<ActividadType[]>([
    { id: "1", descripcion: "1a. Cátedra de Ingeniería", completado: true },
    { id: "2", descripcion: "Plática de Servicio Social", completado: false },
    {
      id: "3",
      descripcion: "Baja de materias AGO-DIC 2025",
      completado: false,
    },
    { id: "4", descripcion: "Hackathon Oracle 2025", completado: false },
    { id: "5", descripcion: "NaviTIND 2025", completado: false },
  ]);

  const [descripcion, setDescripcion] = useState("");

  const agregarActividad = () => {
    const texto = descripcion.trim();
    if (!texto) {
      Alert.alert("Campo Vacío", "Escribe una descripción");
      return;
    }
    const nueva: ActividadType = {
      id: Date.now().toString(),
      descripcion: texto,
      completado: false,
    };
    setActividades((prev) => [nueva, ...prev]);
    setDescripcion("");
  };

  const completarActividad = (id: string) => {
    setActividades((prev) =>
      prev.map((a) => (a.id === id ? { ...a, completado: !a.completado } : a))
    );
  };

  const eliminarActividad = (id: string) => {
    setActividades((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <View style={{ padding: 20, alignItems: "center" }}>
      <Text
        style={{
          fontSize: 25,
          marginTop: 50,
          marginBottom: 12,
        }}
      >
        Agenda Universitaria
      </Text>

      <TextInput
        placeholder="Descripción de La Actividad"
        value={descripcion}
        onChangeText={setDescripcion}
        style={{
          borderWidth: 1,
          borderRadius: 8,
          padding: 10,
          marginBottom: 12,
        }}
      />

      <Button title="Agregar Actividad" onPress={agregarActividad} />

      {actividades.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 20, fontSize: 18 }}>
          No hay actividades
        </Text>
      ) : (
        <ScrollView>
          <View style={{ marginTop: 16 }}>
            {actividades.map((actividad) => (
              <Actividad
                key={actividad.id}
                descripcion={actividad.descripcion}
                completado={actividad.completado}
                onCompletar={() => completarActividad(actividad.id)}
                onEliminar={() => eliminarActividad(actividad.id)}
              />
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
