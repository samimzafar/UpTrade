import { StyleSheet } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "react-native-responsive-screen";

export const styles=StyleSheet.create({
    agentTabViewContainer:{
        shadowColor: '##0000001A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 2,
        elevation: 10, // changed to a greater value
        flexDirection: 'row',
        borderRadius: 2,
        borderColor: '#E0E0E0',
        borderWidth: 1.5,
        height: hp(6),
        width: wp(100),
        alignSelf: 'center',
        alignItems: 'center',
        zIndex: 99, // added zIndex
        backgroundColor: 'white', // added a background color
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      },
      
      agentLotTabView:(value)=>({
        width: wp(50),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:
          value == 'lot' ? '#FDE1D7' : 'white',
        height: hp(6),
      }),
    
      agentFarmerTabView:(value)=>({
        width: wp(50),
        alignItems: 'center',
        justifyContent: 'center',
        height: hp(6),
        backgroundColor:
        value == 'farmer' ? '#FDE1D7' : 'white',
      })

})