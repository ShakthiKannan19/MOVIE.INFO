import { Tabs } from 'expo-router'
import {images} from '../../constants/images'
import {icons} from '../../constants/icons'
import { Image, ImageBackground } from 'react-native'
import { Text ,View} from 'react-native'


const _layout = () => {

    const TabIcon = ({focused, icons, title}) =>{
        if(focused){
            return(
                <ImageBackground source={images.highlight} className="flex flex-row w-full flex-1 min-w-[100px] min-h-16 mt-5 justify-center items-center rounded-full overflow-hidden gap-1" >
                    <Image source={icons}  className="size-5 font-semibold" tintColor="#ffffff" />
                    <Text className="text-base text-white font-semibold">{title}</Text>
                </ImageBackground>
            );
        }
        else{
            return(
                <View className="size-full justify-center items-center mt-4 rounded-full " >
                    <Image source={icons} tintColor="#f3f3f3" />
                </View>
            );
        }
    }

  return (
    <Tabs 
        screenOptions={{
            tabBarShowLabel:false,
            tabBarItemStyle:{
                width:"100%",
                height:"100%",
                justifyContent:"center",
                alignItems:"center",
            },
            tabBarStyle:{
                backgroundColor:"#0f0D23",
                borderRadius:50,
                marginHorizontal:20,
                marginBottom:36,
                height:52,
                position:"absolute",
                overflow:"hidden",
                borderWidth:1,
                borderColor:"#0f0D23",
            }
        }}
    >
        <Tabs.Screen 
            name="index" 
            options={{
                headerShown:false,
                title:'Home',
                tabBarIcon: ({focused}) => (
                    <TabIcon focused={focused} icons={icons.home} title="Home"/>
                )

            }}
        />
        <Tabs.Screen 
            name="Search" 
            options={{
                headerShown:false,
                title:'Search',
                tabBarIcon: ({focused}) => (
                    <TabIcon focused={focused} icons={icons.search} title="Search"/>
                )
            }} 
        />
        <Tabs.Screen 
            name="Saved" 
            options={{
                headerShown:false,
                title:'Save',
                tabBarIcon: ({focused}) => (
                    <TabIcon focused={focused} icons={icons.save} title="Saved"/>
                )
            }} 
        />
    </Tabs>
  )
}

export default _layout
