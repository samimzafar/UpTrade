import React, { Component } from 'react';
import {
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  Keyboard,
  FlatList,
  View,
} from 'react-native';

import { maleTeethIcon, femaleTeethIcon } from './../../utilities/images';

import { ANIMAL_MAX_LIMIT } from '../../utilities/constants'
import { AddFarmerStyle2_ } from "../../styles/index"
import { useHeaderHeight } from '@react-navigation/elements';

import { normalize } from '../../helpers/NormalizeSize';
import { setValue } from '../../utilities/storageWrapper';
import { getValue } from '../../utilities/storageWrapper';

const { width, height } = Dimensions.get('window');
const globalHeight = (height - (200 + 140));

export class AnimalForm extends Component {

  state = {
    full_name: '',
    cnic: '',
    phone: '',
    family_members: '',
    address: '',
    customStyleIndex: 0,
    allData: '',
    data: [
      // { name: '6 - 12', img: require('../../assets/images/teeth/no-teeth.png'), count: 0 },
      { name: '6 - 12', img: require('../../assets/images/teeth/no-teeth.png'), maleCount: 0, femaleCount: 0 },
      { name: '12 - 24', img: require('../../assets/images/teeth/2-teeth.png'), maleCount: 0, femaleCount: 0 },
      { name: '24 - 36', img: require('../../assets/images/teeth/4-teeth.png'), maleCount: 0, femaleCount: 0 },
      { name: '36 +', img: require('../../assets/images/teeth/6-teeth.png'), maleCount: 0, femaleCount: 0 }
    ]
  }
  constructor(props) {
    super(props)
  }

  componentDidMount() {
    // console.log("componentDidMount", this.props.defaultValue);

    (async () => {

      var allData = await getValue('animals_teeth_Values')
      this.setState({ allData: allData })
      var newData = JSON.parse(allData)

      var animalValues = newData[this.props.type]

      var male = animalValues['male']
      var female = animalValues['female']

      var data_ = this.state.data
      data_[0].maleCount = parseInt(male['without_teeth'])
      data_[1].maleCount = parseInt(male['two_teeth'])
      data_[2].maleCount = parseInt(male['four_teeth'])
      data_[3].maleCount = parseInt(male['six_teeth'])

      data_[0].femaleCount = parseInt(female['without_teeth'])
      data_[1].femaleCount = parseInt(female['two_teeth'])
      data_[2].femaleCount = parseInt(female['four_teeth'])
      data_[3].femaleCount = parseInt(female['six_teeth'])

      this.setState({ data: data_ })
      // console.log("All data -> ",allData)



      if (this.props.defaultValue != undefined && this.props.defaultValue != null) {
        //  this.setDefaulData(this.props.defaultValue);
        const defaultVal = this.props.defaultValue;
        if (this.props.type == 'goat') {
          data_[0].maleCount = parseInt(defaultVal.goat[0]['goat_without_teeth'])
          data_[1].maleCount = parseInt(defaultVal.goat[0]['goat_two_teeth'])
          data_[2].maleCount = parseInt(defaultVal.goat[0]['goat_four_teeth'])
          data_[3].maleCount = parseInt(defaultVal.goat[0]['goat_six_teeth'])
          data_[0].femaleCount = parseInt(defaultVal.goat[1]['female_goat_without_teeth'])
          data_[1].femaleCount = parseInt(defaultVal.goat[1]['female_goat_two_teeth'])
          data_[2].femaleCount = parseInt(defaultVal.goat[1]['female_goat_four_teeth'])
          data_[3].femaleCount = parseInt(defaultVal.goat[1]['female_goat_six_teeth'])
          // this.setState({ data: data_ })

        }
        else if (this.props.type == 'sheep') {
          data_[0].maleCount = parseInt(defaultVal.sheep[0]['sheep_without_teeth'])
          data_[1].maleCount = parseInt(defaultVal.sheep[0]['sheep_two_teeth'])
          data_[2].maleCount = parseInt(defaultVal.sheep[0]['sheep_four_teeth'])
          data_[3].maleCount = parseInt(defaultVal.sheep[0]['sheep_six_teeth'])
          data_[0].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_without_teeth'])
          data_[1].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_two_teeth'])
          data_[2].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_four_teeth'])
          data_[3].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_six_teeth'])
        }
        else if (this.props.type == 'cow') {
          data_[0].maleCount = parseInt(defaultVal.cow[0]['cow_without_teeth'])
          data_[1].maleCount = parseInt(defaultVal.cow[0]['cow_two_teeth'])
          data_[2].maleCount = parseInt(defaultVal.cow[0]['cow_four_teeth'])
          data_[3].maleCount = parseInt(defaultVal.cow[0]['cow_six_teeth'])
          data_[0].femaleCount = parseInt(defaultVal.cow[1]['female_cow_without_teeth'])
          data_[1].femaleCount = parseInt(defaultVal.cow[1]['female_cow_two_teeth'])
          data_[2].femaleCount = parseInt(defaultVal.cow[1]['female_cow_four_teeth'])
          data_[3].femaleCount = parseInt(defaultVal.cow[1]['female_cow_six_teeth'])
        }
        else if (this.props.type == 'buffalo') {
          data_[0].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_without_teeth'])
          data_[1].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_two_teeth'])
          data_[2].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_four_teeth'])
          data_[3].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_six_teeth'])
          data_[0].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_without_teeth'])
          data_[1].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_two_teeth'])
          data_[2].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_four_teeth'])
          data_[3].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_six_teeth'])
        }

        var typeDatas = newData[this.props.type]
        var toothDataFemale = {
          'without_teeth': data_[0].femaleCount,
          'two_teeth': data_[1].femaleCount,
          'four_teeth': data_[2].femaleCount,
          'six_teeth': data_[3].femaleCount
        }
        var toothDataMale = {
          'without_teeth': data_[0].maleCount,
          'two_teeth': data_[1].maleCount,
          'four_teeth': data_[2].maleCount,
          'six_teeth': data_[3].maleCount
        }
        typeDatas['female'] = toothDataFemale
        typeDatas['male'] = toothDataMale

        newData[this.props.type] = typeDatas
        setValue('animals_teeth_Values', JSON.stringify(newData));

      }
      this.setState({ data: data_ });

    })();
  }

  setDefaulData(defaultVal) {
    if (this.props.type == 'goat') {
      data_[0].maleCount = parseInt(defaultVal.goat[0]['goat_without_teeth'])
      data_[1].maleCount = parseInt(defaultVal.goat[0]['goat_two_teeth'])
      data_[2].maleCount = parseInt(defaultVal.goat[0]['goat_four_teeth'])
      data_[3].maleCount = parseInt(defaultVal.goat[0]['goat_six_teeth'])
      // data_[0].femaleCount = parseInt(defaultVal.goat[1]['female_goat_without_teeth'])
      // data_[1].femaleCount = parseInt(defaultVal.goat[1]['female_goat_two_teeth'])
      // data_[2].femaleCount = parseInt(defaultVal.goat[1]['female_goat_four_teeth'])
      // data_[3].femaleCount = parseInt(defaultVal.goat[1]['female_goat_six_teeth'])
      // this.setState({ data: data_ })

    }
    // else if(this.props.type == 'sheep'){
    //   data_[0].maleCount = parseInt(defaultVal.sheep[0]['sheep_without_teeth'])
    //   data_[1].maleCount = parseInt(defaultVal.sheep[0]['sheep_two_teeth'])
    //   data_[2].maleCount = parseInt(defaultVal.sheep[0]['sheep_four_teeth'])
    //   data_[3].maleCount = parseInt(defaultVal.sheep[0]['sheep_six_teeth'])
    //   data_[0].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_without_teeth'])
    //   data_[1].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_two_teeth'])
    //   data_[2].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_four_teeth'])
    //   data_[3].femaleCount = parseInt(defaultVal.sheep[1]['female_sheep_six_teeth'])
    // }
    // else if(this.props.type == 'cow'){
    //   data_[0].maleCount = parseInt(defaultVal.cow[0]['cow_without_teeth'])
    //   data_[1].maleCount = parseInt(defaultVal.cow[0]['cow_two_teeth'])
    //   data_[2].maleCount = parseInt(defaultVal.cow[0]['cow_four_teeth'])
    //   data_[3].maleCount = parseInt(defaultVal.cow[0]['cow_six_teeth'])
    //   data_[0].femaleCount = parseInt(defaultVal.cow[1]['female_cow_without_teeth'])
    //   data_[1].femaleCount = parseInt(defaultVal.cow[1]['female_cow_two_teeth'])
    //   data_[2].femaleCount = parseInt(defaultVal.cow[1]['female_cow_four_teeth'])
    //   data_[3].femaleCount = parseInt(defaultVal.cow[1]['female_cow_six_teeth'])
    // }
    // else if(this.props.type == 'buffalo'){
    //   data_[0].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_without_teeth'])
    //   data_[1].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_two_teeth'])
    //   data_[2].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_four_teeth'])
    //   data_[3].maleCount = parseInt(defaultVal.buffalo[0]['buffalo_six_teeth'])
    //   data_[0].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_without_teeth'])
    //   data_[1].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_two_teeth'])
    //   data_[2].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_four_teeth'])
    //   data_[3].femaleCount = parseInt(defaultVal.buffalo[1]['female_buffalo_six_teeth'])
    // }


  }

  componentWillReceiveProps(nextProps) {
    // console.log("Recieved", nextProps)

    // if(this.props.defaultValue != nextProps.defaultValue){
    //   console.log("Recieved")
    // }
  }

  onAuthComplete(props) { }

  async _handlePress() {
    Keyboard.dismiss();
  }

  femaleTeethChanged(text, number) {
    let data_ = this.state.data

    let item = data_[number]
    if (text === '+') {
      // if (item.femaleCount + 1 > ANIMAL_MAX_LIMIT) {
      //   return
      // }

      item.femaleCount = item.femaleCount + 1
    } else {
      if (item.femaleCount > 0) {
        item.femaleCount = item.femaleCount - 1
      }
    }

    data_[number] = item

    this.setState({ data: data_ });

    var toothData = {
      'without_teeth': data_[0].femaleCount,
      'two_teeth': data_[1].femaleCount,
      'four_teeth': data_[2].femaleCount,
      'six_teeth': data_[3].femaleCount
    }

    var allData = this.state.allData
    var newData = JSON.parse(allData)
    var typeData = newData[this.props.type]
    typeData['female'] = toothData
    newData[this.props.type] = typeData

    setValue('animals_teeth_Values', JSON.stringify(newData))
    this.setState({ allData: JSON.stringify(newData) })
  }

  maleTeethChanged(text, number) {

    let data_ = this.state.data
    let item = data_[number]
    if (text === '+') {

      // if (item.maleCount + 1 > ANIMAL_MAX_LIMIT) {
      //   return
      // }

      item.maleCount = item.maleCount + 1
    } else {
      if (item.maleCount > 0) {
        item.maleCount = item.maleCount - 1
      }
    }

    data_[number] = item

    this.setState({ data: data_ });

    var toothData = {
      'without_teeth': data_[0].maleCount,
      'two_teeth': data_[1].maleCount,
      'four_teeth': data_[2].maleCount,
      'six_teeth': data_[3].maleCount
    }

    var allData = this.state.allData
    var newData = JSON.parse(allData)
    var typeData = newData[this.props.type]
    typeData['male'] = toothData
    newData[this.props.type] = typeData

    setValue('animals_teeth_Values', JSON.stringify(newData))
    this.setState({ allData: JSON.stringify(newData) })
  }

  async updateParentState(data) {
    this.props.updateParentState(data);
  }

  render() {
    // console.log("Render ",this.props.defaultValue)
    // this.updateParentState(this.state.data);

    return (
      <View style={[AddFarmerStyle2_.container, { width: width, height: globalHeight }]}>

        <FlatList
          style={{ height: height - normalize(201), width: width }}
          data={this.state.data}
          showsHorizontalScrollIndicator={false}
          horizontal={false}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) =>
            <View style={{
              height: 201,
              width: width
            }}>

              <View style={{
                height: 200,
                flex: 1,
                flexDirection: 'row'
              }}>

                <View style={{ flex: 1 }}>

                  <View style={{ flex: 3, alignItems: 'center', marginTop: 20 }}>
                    <Image source={item.img} />
                  </View>

                  <View style={{ flex: 1, alignItems: 'center' }}>
                    <View style={{ height: 50, flexDirection: 'row', alignItems: 'center' }}>
                      <Image
                        source={require('../../assets/images/noun_Calendar.png')} />
                      <Text style={AddFarmerStyle2_.textAge}>{item.name}</Text>
                    </View>
                  </View>

                </View>

                <View style={AddFarmerStyle2_.decimalParentView}  >

                  <View style={AddFarmerStyle2_.decimalView}>

                    <Image source={femaleTeethIcon} style={AddFarmerStyle2_.imageStyle} />

                    <TouchableOpacity onPress={() => this.femaleTeethChanged('+', index)} style={AddFarmerStyle2_.btn}>
                      <Text style={AddFarmerStyle2_.btnText}>+</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={AddFarmerStyle2_.btn}>
                      <Text style={AddFarmerStyle2_.btnText}>{item.femaleCount}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => this.femaleTeethChanged('-', index)} style={AddFarmerStyle2_.btn}>
                      <Text style={AddFarmerStyle2_.btnText}>-</Text>
                    </TouchableOpacity>

                  </View>

                  <View style={{ margin: 5 }} />

                  <View style={AddFarmerStyle2_.decimalView}>

                    <Image source={maleTeethIcon} style={AddFarmerStyle2_.imageStyle} />

                    <TouchableOpacity onPress={() => this.maleTeethChanged('+', index)} style={AddFarmerStyle2_.btn}>
                      <Text style={AddFarmerStyle2_.btnText}>+</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={AddFarmerStyle2_.btn}>
                      <Text style={AddFarmerStyle2_.btnText}>{item.maleCount}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => this.maleTeethChanged('-', index)} style={AddFarmerStyle2_.btn}><
                      Text style={AddFarmerStyle2_.btnText}>-</Text>
                    </TouchableOpacity>

                  </View>

                </View>

              </View>

              <View style={{ height: 0.5, backgroundColor: 'gray' }} />

            </View>
          } />
      </View>
    );
  }
}

export default AnimalForm;