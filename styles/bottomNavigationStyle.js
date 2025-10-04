import { StyleSheet } from 'react-native';
import { normalize } from '../helpers/NormalizeSize';
export default StyleSheet.create({
  appContainer: {
    flex: 1,
  },

  topSearchWrap: {
    // flex: 10,
    flexDirection: 'row',
    //alignItems: 'center',
    backgroundColor: '#F7392F',
    paddingLeft: normalize(16),
    paddingRight: normalize(16),
    height:normalize(55)
  },
  tabsWrap: {
    flex: 90,
  },
  topLogoWrap: {
    flex: normalize(15),
    alignItems: 'flex-start',
    // width:58
  },
  topLogo: {
    width: normalize(36),
    height: normalize(36),
  },
  searchInputWrap: {
    flex: 85,
    height: normalize(26),
    flexDirection: 'row',
    justifyContent: 'flex-start',
    backgroundColor: '#ffffff',
    borderRadius: normalize(20)
  },
  searchIconWrap: {
    // flex: 10,
    width: normalize(34),
    justifyContent: 'center',
    //alignItems: 'center'
  },
  searchIcon: {
    width: normalize(24),
    height: normalize(24),
  },
  searchStyles: {
    flex: 80,
    padding: 0,
    fontFamily:'Roboto-Medium',
    fontSize:normalize(12)
  },
  tabContainer: {
    flex: 1,
  },
  tabNav: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    //alignItems: 'center',
    backgroundColor: '#F2F2F2',
    height: normalize(48),
    paddingLeft:normalize(20),
    paddingRight:normalize(20)
    // flex:1
  },
  tabNavInner: {
    flex: 1
  },tabNavIcon: {
    flex: 1,
     //alignItems: 'center', 
     justifyContent: 'space-evenly'
  },
  labelStyle: {
    color: '#787674'
  },
  tabStyle: {
    height: normalize(48),
    elevation: 0,
  },
  tabImage: {
    width: normalize(36),
    height: normalize(36),
  }
});
