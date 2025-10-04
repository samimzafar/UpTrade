import React, {useEffect, useState} from 'react';
import {Image, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {Icons} from '../../assets/images';
import {strings} from '../../locales/i18n';
import {fetchGet} from '../../utilities/APIManager';
import {disableGradient, gradientColors} from '../../utilities/colors';
import {
  GET_ANIMAL_DETAILS,
  GET_VACCINATION_LIST,
} from '../../utilities/constants';
import {Loader_} from '../shared';
import {healthIcon} from './../../utilities/images';
import styles from './styles';

export default function HealtCheck({navigation, route}) {
  const [isLoading, setLoading] = useState(false);
  const [vacinationList, setVaccinationList] = useState([]);
  const [vaccinationResult, setVaccinationResult] = useState([]);
  const [goatHealth, setGoatHealth] = useState(null);
  const {goat_id, isEdited} = route?.params;
  const [animalData, setAnimalData] = useState(null);
  useEffect(() => {
    getAnimalRecord();
  }, []);

  const getAnimalRecord = async () => {
    try {
      setLoading(true);
      const animalResponse = await fetchGet(`${GET_ANIMAL_DETAILS}${goat_id}`);
      if (animalResponse?.status === 200 && animalResponse?.data) {
        let response = await fetchGet(GET_VACCINATION_LIST);
        if (response.status == 200) {
          if (animalResponse?.data?.vaccinations.length > 0) {
            const vaccinationTemp = animalResponse?.data?.vaccinations.map(
              item => {
                return {
                  vaccination_id: item.vaccination_id,
                  vaccination_status: item.vaccination_status,
                };
              },
            );
            setVaccinationResult(vaccinationTemp);
          }
          setAnimalData(animalResponse?.data);
          setGoatHealth(animalResponse?.data?.goat_health);
          setVaccinationList(response?.data);
          setLoading(false);
        } else {
          setLoading(false);
        }
      }
    } catch (error) {
      setLoading(false);
    }
  };

  const healthCheck = (vacItem, status) => {
    let tempArray = [...vaccinationResult];
    let findIndex = tempArray.findIndex(
      item => item?.vaccination_id == vacItem?.vaccination_id,
    );
    if (findIndex !== -1) {
      tempArray[findIndex].vaccination_status = status;
    } else {
      tempArray.push({
        vaccination_id: vacItem?.vaccination_id,
        vaccination_status: status,
      });
    }
    setVaccinationResult(tempArray);
  };
  if (isLoading) {
    return <Loader_ />;
  }
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.titleText}>
          {strings('tag_animal.health_question')}
        </Text>
        <Image resizeMode="contain" source={healthIcon} style={styles.heart} />
        <View style={styles.healthContainer}>
          <TouchableOpacity onPress={() => setGoatHealth('tick')}>
            <Image
              source={
                goatHealth !== 'tick'
                  ? require('../../assets/images/HealthTick.png')
                  : require('../../assets/images/filledHealthy.png')
              }
              style={styles.healthImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setGoatHealth('cross')}>
            <Image
              source={
                goatHealth !== 'cross'
                  ? require('../../assets/images/HealthCross.png')
                  : require('../../assets/images/filledUnHealthy.png')
              }
              style={styles.healthImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.line} />
        <Image
          source={require('../../assets/images/VaccineInjection.png')}
          style={styles.vaccineImage}
          resizeMode="contain"
        />
        <View style={styles.margin} />

        {vacinationList?.map((vacItem, index) => {
          return (
            <View style={{marginTop: index != 0 ? heightPercentageToDP(1) : 0}}>
              <View style={styles.healthCheckContainer}>
                <View style={styles.btnContainer}>
                  <TouchableOpacity onPress={() => healthCheck(vacItem, 1)}>
                    <Image
                      source={
                        vaccinationResult?.find(
                          item =>
                            item?.vaccination_id == vacItem?.vaccination_id,
                        )?.vaccination_status == 1
                          ? require('../../assets/images/VacFillTick.png')
                          : require('../../assets/images/VacTick.png')
                      }
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => healthCheck(vacItem, 0)}>
                    <Image
                      source={
                        vaccinationResult?.find(
                          item =>
                            item?.vaccination_id == vacItem?.vaccination_id,
                        )?.vaccination_status == 0
                          ? require('../../assets/images/VacFillCross.png')
                          : require('../../assets/images/VacCross.png')
                      }
                      style={styles.icon}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </View>
                <Text style={styles.healthTitle}>
                  {vacItem?.vaccination_name}
                </Text>
              </View>
              <View style={styles.line} />
            </View>
          );
        })}
        <View style={styles.margin2} />
        <TouchableOpacity
          activeOpacity={0.9}
          disabled={
            goatHealth === null ||
            vaccinationResult.length !== vacinationList.length
          }
          onPress={() =>
            navigation.replace('TagAnimalDetail', {
              data: {healthCheck: goatHealth, vaccinationResult},
              animalData,
              isEdited,
            })
          }>
          <LinearGradient
            colors={
              goatHealth === null ||
              vaccinationResult.length !== vacinationList.length
                ? disableGradient
                : gradientColors
            }
            style={styles.checkButton}>
            <Image
              source={Icons.tick}
              style={styles.tickIcon}
              resizeMode="contain"
            />
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
