import { StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface CourseTheoryProp {
    courseTheoryId: string
    name: string
    marks: number
    onDelete: (CourseTheoryId: string) => void
}

export const CourseTheoryItem = ({ courseTheoryId, name, marks, onDelete }: CourseTheoryProp) => {
    return (
        <View style={styles.rowItemCard}>
            <View style={styles.topRow}>
                <Text style={styles.courseName} numberOfLines={1}>Course Name:  {name} (TH)</Text>
            </View>

            <View style={styles.bottomRow}>
                <View>
                    <Text style={styles.courseMarks}>{marks} Marks</Text>
                </View>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(courseTheoryId)}><Text style={styles.deleteBtnText}>Remove</Text></TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    rowItemCard: {
        backgroundColor: '#F9FAFB',
        borderColor: '#E5E7EB',
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        width: '100%',
    },
    topRow: {
        marginBottom:8,
    },
    courseName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1F2937',
        lineHeight:20,

    },
    bottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    courseMarks: {
        fontSize: 13,
        fontWeight: '500',
        color: '#4B5563',
    },
    deleteBtn: {
       paddingVertical: 4,
        paddingHorizontal: 8,
    },
    deleteBtnText: {
        color: '#EF4444',
        fontSize: 13,
        fontWeight: '600',
    }
})