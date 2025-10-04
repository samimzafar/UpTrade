import { createStackNavigator, createAppContainer, createMaterialTopTabNavigator } from 'react-navigation';
import HomeContainer from '../containers/homeContainer';
import SignInContainer from '../containers/signInContainer';
import Initial from '../components/auth/Initial';
import AddFarmer1 from '../components/farmer/AddFarmer1';
import AddFarmer2 from '../containers/farmerContainer';
import TagView from '../components/tag/tagView';
import AnimalForm from '../components/farmer/AnimalForm';

var screenName = 'Initial'

const MainTab = createMaterialTopTabNavigator(
  {
     A: AnimalForm,
     B: AnimalForm,
     C: AnimalForm,
     D: AnimalForm,
  },
  {
    tabBarPosition: 'top',

  }
);


export default MainTab;