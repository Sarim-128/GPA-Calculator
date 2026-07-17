import { useEffect, useState } from "react"
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SemesterItem } from "./src/components/SemesterItem"
import { SafeAreaProvider } from "react-native-safe-area-context"
import  AsyncStorage from "@react-native-async-storage/async-storage"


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
interface Semester {
  id: string
  coursesTheory: CourseTheory[]
  coursesLab: CourseLab[]
}

const App = () => {

  const [semester, setSemester] = useState<Semester[]>([])

  useEffect(()=>{
    const loadData = async ()=>{
      try{
        const savedData = await AsyncStorage.getItem('@semester_data')
        if(savedData !== null){
          setSemester(JSON.parse(savedData))
        }
      } catch (error){
        console.error("Failed to load semester metrics." ,error)
      }
    }
    loadData()
  },[])

  useEffect(()=>{
    const saveData = async ()=>{
      try{
        await AsyncStorage.setItem('@semester_data', JSON.stringify(semester))
      } catch(error){
        console.error("Failed to write semester data.",error)
      }
    }
    if(semester.length>0){
      saveData()
    }
  },[semester])

  const addSemester = (coursesTheory: CourseTheory[], coursesLab: CourseLab[]) => {
    const newSemester: Semester = {
      id: Date.now().toString(),
      coursesTheory,
      coursesLab,
    }

    setSemester([...semester, newSemester])
  }

  const deleteSemester = (semesterId: string) => {
    const updatedSemester = semester.filter(sem => sem.id !== semesterId)
    setSemester(updatedSemester)
  }

  const addCourseTheoryToSemester = (courseThName: string, courseThMarks: number, courseThCreditHours: number, semesterId: string) => {
    const newCourseTh: CourseTheory = {
      id: Date.now().toString(),
      name: courseThName,
      marks: courseThMarks,
      creditHours: courseThCreditHours
    }

    const updatedSemester = semester.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          coursesTheory: [...sem.coursesTheory, newCourseTh]
        }
      }
      return sem
    })
    setSemester(updatedSemester)
  }


  const deleteCourseTheoryFromSemester = (courseThId: string, semesterId: string) => {
    const updatedSemester = semester.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          coursesTheory: sem.coursesTheory.filter(courseTh => courseTh.id !== courseThId)
        }
      }
      return sem
    })

    setSemester(updatedSemester)
  }

  const addCourseLabToSemester = (courseLName: string, courseLMarks: number, courseLCreditHours: number, semesterId: string) => {
    const newCourseL: CourseLab = {
      id: Date.now().toString(),
      name: courseLName,
      marks: courseLMarks,
      creditHours: courseLCreditHours
    }

    const updatedSemester = semester.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          coursesLab: [...sem.coursesLab, newCourseL]
        }
      }
      return sem
    })
    setSemester(updatedSemester)
  }


  const deleteCourseLabFromSemester = (courseLId: string, semesterId: string) => {
    const updatedSemester = semester.map(sem => {
      if (sem.id === semesterId) {
        return {
          ...sem,
          coursesLab: sem.coursesLab.filter(courseL => courseL.id !== courseLId)
        }
      }
      return sem
    })

    setSemester(updatedSemester)
  }

  const getGpaValue = (marks: number): number => {
    if (marks >= 86) return 4.0;
    if (marks >= 80) return 3.66;
    if (marks >= 75) return 3.33;
    if (marks >= 70) return 3.0;
    if (marks >= 67) return 2.66;
    if (marks >= 63) return 2.33;
    if (marks >= 60) return 2.00;
    if (marks >= 57) return 1.66;
    if (marks >= 54) return 1.30;
    if (marks >= 50) return 1.0;
    return 0.0
  }

  const calculateSemesterGPA = (sem: Semester): string => {
    let totalGradePoints_X_Credits = 0;
    let totalCredits = 0;

    sem.coursesTheory.forEach((ct) => {
      const gpaValue = getGpaValue(ct.marks);
      totalGradePoints_X_Credits += (gpaValue * ct.creditHours);
      totalCredits += ct.creditHours;
    });

    sem.coursesLab.forEach((cl) => {
      const normalizedLabMarks = cl.marks * 2;
      const gpaValue = getGpaValue(normalizedLabMarks);
      totalGradePoints_X_Credits += (gpaValue * cl.creditHours);
      totalCredits += cl.creditHours;
    });

    if (totalCredits === 0) return "0.00";
    return (totalGradePoints_X_Credits / totalCredits).toFixed(2);
  };

  const calculateCGPA = (): string => {
    let totalGradePoints_X_Credits = 0;
    let totalCredits = 0;

    semester.forEach((sem) => {

      sem.coursesTheory.forEach((ct) => {
        const gpaValue = getGpaValue(ct.marks);
        totalGradePoints_X_Credits += (gpaValue * ct.creditHours)
        totalCredits += ct.creditHours
      });

      sem.coursesLab.forEach((cl) => {
        const normalizedLabMarks = cl.marks * 2;
        const gpaValue = getGpaValue(normalizedLabMarks)
        totalGradePoints_X_Credits += (gpaValue * cl.creditHours)
        totalCredits += cl.creditHours

      });
    })

    if (totalCredits === 0) return "0.00"
    return (totalGradePoints_X_Credits / totalCredits).toFixed(2)
  }

  return (
    

    <SafeAreaProvider style={styles.safeArea}>
      <View style={styles.body}>
      
      <View style={styles.headerCard}>
        <Text style={styles.headerLabel}>Cumulative CGPA</Text>
          <Text style={styles.headerScore}>{calculateCGPA()}</Text>
      </View>

      <ScrollView style={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {semester.map((sem, index) => (
          <SemesterItem
            key={sem.id}
            semesterId={sem.id}
            index={index}
            coursesTheory={sem.coursesTheory}
            coursesLab={sem.coursesLab}
            onAddCourseLab={addCourseLabToSemester}
            onAddCourseTheory={addCourseTheoryToSemester}
            onDeleteCourseLab={deleteCourseLabFromSemester}
            onDeleteCourseTheory={deleteCourseTheoryFromSemester}
            onDeleteSemester={deleteSemester}
            semesterGPA={calculateSemesterGPA(sem)} />
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.addbutton} onPress={() => addSemester([], [])}><Text style={styles.addButtonText}>+ Add Semester</Text></TouchableOpacity>
    </View>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  safeArea:{
    flex:1,
    backgroundColor: '#F8F9FA',
  },
  body: {
    flex:1,
    paddingHorizontal:20,
    paddingTop:15,
    paddingBottom:10,
  },
  headerCard:{
    backgroundColor: '#4F46E5',
    paddingVertical:18,
    borderRadius:16,
    marginBottom:20,
    alignItems:'center',
    justifyContent:'center',
    shadowColor:'#4F46E5',
    shadowOffset:{width:0,height:4},
    shadowOpacity:0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  headerLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerScore:{
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 4,
  },
  scrollBody: {
    flex:1
  },
  addbutton: {
    backgroundColor: '#10B981',
    paddingVertical:16,
    borderRadius: 12,
    alignItems:'center',
    marginTop:10,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
    
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  }
})

export default App