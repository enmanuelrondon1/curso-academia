//"app/(routes)/(root)/components/AppSidebar/AppSidebar.data.ts"
import { BookOpen, ChartArea, GraduationCap, House, Settings2, SquareTerminal } from "lucide-react";

export const routes = [
    {
        title:"Home",
        url:"/",
        icon: House
    },
     {
        title:"Cursos",
        url:"/cursos",
        icon: SquareTerminal
    },
     {
        title:"Mis cursos",
        url:"/mis-cursos",
        icon: BookOpen
    },
     {
        title:"Ajustes",
        url:"/settings",
        icon: Settings2
    },
]

export const routesTeacher  = [
    {
        title:"Cursos",
        url:"/teacher",
        icon: GraduationCap
    },
    {
        title:"Analiticas",
        url:"/teacher/analytics",
        icon:ChartArea
    }
]