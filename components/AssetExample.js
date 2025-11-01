import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';

const APP_CONFIG = {
  colors: {
    primary: '#b21e27',
    text: '#000000',
    background: '#ffffff',
  },
  typography: {
    welcomeSize: 18,
    bioSize: 16,
    lineHeight: 24,
  },
  layout: {
    imageSize: 200,
    containerPadding: 20,
    spacing: 30,
  },
  content: {
    universityName: ['WELCOME TO THE UNIVERSITY of the', 'CUMBERLANDS.'],
    courseId: 'Course ID: MSCS 533',
    studentName: 'Hareesh Devulapalli',
    bioDescription: 'is a PhD student in Information Technology at UC, focusing on advanced IT concepts and research methodologies.',
  },
};

const WelcomeHeader = () => {
  const welcomeMessage = `${APP_CONFIG.content.universityName[0]}\n${APP_CONFIG.content.universityName[1]}\n${APP_CONFIG.content.courseId}`;
  
  return (
    <Text style={componentStyles.headerText}>
      {welcomeMessage}
    </Text>
  );
};

const StudentName = ({ name }) => {
  return (
    <Text style={componentStyles.highlightedName}>
      {name}
    </Text>
  );
};

const BiographyContent = () => {
  return (
    <Text style={componentStyles.biographyText}>
      <StudentName name={APP_CONFIG.content.studentName} />
      {' '}{APP_CONFIG.content.bioDescription}
    </Text>
  );
};

const ProfileImage = () => {
  return (
    <Image
      source={require('../assets/professional-picture')}
      style={componentStyles.profileImage}
      resizeMode="cover"
    />
  );
};

const BiographySection = () => {
  return (
    <View style={componentStyles.biographyContainer}>
      <BiographyContent />
      <ProfileImage />
    </View>
  );
};

// The code below will display my BioSketch @ UC, and it's amazing!!!!!
export default function AssetExample() {
  return (
    <ScrollView contentContainerStyle={componentStyles.mainContainer}>
      <View style={componentStyles.contentWrapper}>
        <WelcomeHeader />
        <BiographySection />
      </View>
    </ScrollView>
  );
}

const componentStyles = StyleSheet.create({
  mainContainer: {
    flexGrow: 1,
    backgroundColor: APP_CONFIG.colors.primary,
    padding: APP_CONFIG.layout.containerPadding,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  headerText: {
    fontSize: APP_CONFIG.typography.welcomeSize,
    fontWeight: 'bold',
    color: APP_CONFIG.colors.text,
    textAlign: 'center',
    marginBottom: APP_CONFIG.layout.spacing,
  },
  biographyContainer: {
    backgroundColor: APP_CONFIG.colors.background,
    padding: APP_CONFIG.layout.containerPadding,
    width: '100%',
  },
  biographyText: {
    fontSize: APP_CONFIG.typography.bioSize,
    color: APP_CONFIG.colors.text,
    lineHeight: APP_CONFIG.typography.lineHeight,
    textAlign: 'center',
  },
  highlightedName: {
    fontWeight: 'bold',
    color: APP_CONFIG.colors.primary,
  },
  profileImage: {
    width: APP_CONFIG.layout.imageSize,
    height: APP_CONFIG.layout.imageSize,
    marginVertical: 10,
    alignSelf: 'center',
  },
});

