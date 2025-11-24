import { View, Text, TouchableOpacity } from "react-native";
import { FormType } from "../../types/Form";
import styles from "./style";

interface Props {
  item: FormType;
  onRemove: (id: string) => void;
}

export default function FormItem({ item, onRemove }: Props) {
  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.fullName}</Text>
        <Text style={styles.label}>📧 {item.email}</Text>
        <Text style={styles.label}>📱 {item.phone}</Text>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onRemove(item.id)}
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}
