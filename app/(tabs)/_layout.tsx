import{Stack,Tabs} from "expo-router"
import FontAwesome from '@expo/vector-icons/FontAwesome';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
export default function Layout(){
    return(
        <Tabs screenOptions={{tabBarActiveTintColor:"coral"}}>
            
            <Tabs.Screen name="index" options={{title:"Home",
                tabBarIcon:({color})=>(
                    <FontAwesome name="home" size={24} color={color} />
                )
            }}/>
            <Tabs.Screen name="Login" options={{title:"Login",
                tabBarIcon:({color})=>(
                    <SimpleLineIcons name="login" size={24} color={color} />
                )
            }}/>
        </Tabs>
    )
}