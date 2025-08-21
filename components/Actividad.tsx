import React from "react";
import { View, Text, Pressable } from "react-native";

type Propiedades = {
  descripcion: string;
  completado: boolean;
  onCompletar: () => void;
  onEliminar: () => void;
};

export default function Actividad(propiedades: Propiedades) {
  const { descripcion, completado, onCompletar, onEliminar } = propiedades;

  return (
    <View
      style={{
        padding: 12,
        borderWidth: 1,
        borderRadius: 10,
        marginTop: 10,
        gap: 8,
      }}
    >
      <Text
        style={{
          fontSize: 16,
          textDecorationLine: completado ? "line-through" : "none",
          opacity: completado ? 0.6 : 1,
          fontWeight: "500",
        }}
      >
        {descripcion}
      </Text>

      <View style={{ flexDirection: "row", gap: 10 }}>
        <Pressable
          onPress={onCompletar}
          style={{
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8,
            borderWidth: 1,
            backgroundColor: completado ? "#FF9E39" : "#FFFFFF", // Azul si está completado
          }}
        >
          <Text style={{ color: completado ? "white" : "#black" }}>
            {completado ? "Desmarcar" : "Completar"}
          </Text>
        </Pressable>

        <Pressable
          onPress={onEliminar}
          style={{
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 8,
            borderWidth: 1,
            backgroundColor: "#BE2525",
          }}
        >
          <Text style={{ color: "#FFFFFF" }}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );
}
