import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import { CourseTheoryItem } from "./CourseTheoryItem"
import { CourseLabItem } from "./CourseLabItem"
import { useState } from "react"

interface CourseTheory {
    id: string
    name: string
    marks: number
    creditHours: number
}
interface CourseLab {
    id: string
    name: string
    marks: number
    creditHours: number
}
interface SemesterItemProp {
    semesterId: string
    coursesTheory: CourseTheory[]
    coursesLab: CourseLab[],
    onDeleteSemester: (semesterId: string) => void
    onAddCourseTheory: (name: string, marks: number, creditHours: number, semesterId: string) => void
    onAddCourseLab: (name: string, marks: number, creditHours: number, semesterId: string) => void
    onDeleteCourseTheory: (courseTheoryId: string, semesterId: string) => void
    onDeleteCourseLab: (courseLabId: string, semesterId: string) => void
    index: number,
    semesterGPA: string
}

export const SemesterItem = ({
    semesterId,
    coursesTheory,
    coursesLab,
    onDeleteSemester,
    onAddCourseTheory,
    onAddCourseLab,
    onDeleteCourseTheory,
    onDeleteCourseLab,
    semesterGPA,
    index }: SemesterItemProp) => {

    const [courseThName, setCourseThName] = useState('')
    const [courseThMarks, setCourseThMarks] = useState('')
    const [courseLName, setCourseLName] = useState('')
    const [courseLMarks, setCourseLMarks] = useState('')
    const [courseThCredits, setCourseThCredits] = useState('')
    const [courseLCredits, setCourseLCredits] = useState('')

    const handleAddCourseTheory = () => {
        const marksNum = parseFloat(courseThMarks) || 0
        const creditNum = parseFloat(courseThCredits) || 0
        onAddCourseTheory(courseThName, marksNum, creditNum, semesterId)
        setCourseThName('')
        setCourseThMarks('')
        setCourseThCredits('')
    }

    const handleAddCourseLab = () => {
        const marksNum = parseFloat(courseLMarks) || 0
        const creditNum = parseFloat(courseLCredits) || 0
        onAddCourseLab(courseLName, marksNum, creditNum, semesterId)
        setCourseLName('')
        setCourseLMarks('')
        setCourseLCredits('')
    }


    return (
        <View style={styles.cardContainer}>

            <View style={styles.cardHeader}>

                <View>
                    <Text style={styles.semesterTitle}>Semester {index + 1}</Text>
                    <Text style={styles.semesterGpaText}>GPA: {semesterGPA}</Text>
                </View>

                <TouchableOpacity style={styles.deleteSemBtn} onPress={() => onDeleteSemester(semesterId)}><Text style={styles.deleteSemBtnText}>Delete Semester</Text></TouchableOpacity>


            </View>



            <View style={styles.sectionContainer}>

                <Text style={styles.sectionTitle}>Theory Courses</Text>
                {coursesTheory.map((ct) => (
                    <CourseTheoryItem key={ct.id} courseTheoryId={ct.id} name={ct.name} marks={ct.marks} onDelete={(ctId) => onDeleteCourseTheory(ctId, semesterId)} ></CourseTheoryItem>
                ))}

                <View style={styles.inputRow}>
                    <TextInput style={[styles.input, { flex: 2 }]} onChangeText={setCourseThName} value={courseThName} placeholder='Name' placeholderTextColor='gray'></TextInput>
                    <TextInput keyboardType="numeric" style={[styles.input, { flex: 1 }]} onChangeText={setCourseThMarks} value={courseThMarks} placeholder='Marks' placeholderTextColor='gray'></TextInput>
                    <TextInput keyboardType="numeric" style={[styles.input, { flex: 1 }]} onChangeText={setCourseThCredits} value={courseThCredits} placeholder='Credits Hrs.' placeholderTextColor='gray'></TextInput>

                </View>
                <TouchableOpacity style={styles.addCourseBtn} onPress={handleAddCourseTheory}><Text style={styles.addCourseBtnText}>Add Theory Course</Text></TouchableOpacity>

            </View>



            <View style={styles.sectionContainer}>
                <Text style={styles.sectionTitle}>Lab Courses</Text>
                {coursesLab.map((cl) => (
                    <CourseLabItem key={cl.id} courseLabId={cl.id} name={cl.name} marks={cl.marks} onDelete={(clId) => onDeleteCourseLab(clId, semesterId)} ></CourseLabItem>
                ))}

                <View style={styles.inputRow}>
                    <TextInput style={[styles.input, { flex: 2 }]} onChangeText={setCourseLName} value={courseLName} placeholder='Name' placeholderTextColor='gray'></TextInput>
                    <TextInput keyboardType="numeric" style={[styles.input, { flex: 1 }]} onChangeText={setCourseLMarks} value={courseLMarks} placeholder='Marks' placeholderTextColor='gray'></TextInput>
                    <TextInput keyboardType="numeric" style={[styles.input, { flex: 1 }]} onChangeText={setCourseLCredits} value={courseLCredits} placeholder='Credit Hrs' placeholderTextColor='gray'></TextInput>
                </View>


                <TouchableOpacity style={styles.addCourseBtn} onPress={handleAddCourseLab}><Text style={styles.addCourseBtnText}>Add Lab Course </Text></TouchableOpacity>



            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
        elevation: 2
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: "#dadada",
        paddingBottom: 12,
        marginBottom: 16,
    },
    semesterTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: "#1F2937",
    },
    semesterGpaText: {
        fontSize: 15,
        color: '#4F46E5',
        fontWeight: '600',
        marginTop: 2,
    },
    deleteSemBtn: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: "#FEE2E2"
    },
    deleteSemBtnText: {
        color: '#EF4444',
        fontSize: 12,
        fontWeight: '600'
    },
    sectionContainer: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4B5563',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        textAlign: 'center'
    },
    inputRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 8
    },
    input: {
        backgroundColor: "#F9FAFB",
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 8,
        height: 42,
        paddingHorizontal: 10,
        fontSize: 13,
        color: '#1F2937',
    },
    addCourseBtn:{
        backgroundColor: '#EFF6FF',
        borderWidth: 1,
        borderColor: '#BFDBFE',
        borderRadius: 8,
        paddingVertical: 10,
        alignItems: 'center',
        marginTop: 14,
    },
    addCourseBtnText: {
        color: '#2563EB',
        fontWeight: '600',
        fontSize: 13,
    }


})