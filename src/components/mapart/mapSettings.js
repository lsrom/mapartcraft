import React, { Component } from "react";

import AutoCompleteInputBlockToAdd from "./autoCompleteInputBlockToAdd/autoCompleteInputBlockToAdd";

import BufferedNumberInput from "./bufferedNumberInput/bufferedNumberInput";

import Tooltip from "../tooltip";

import BackgroundColourModes from "./json/backgroundColourModes.json";
import CropModes from "./json/cropModes.json";
import DitherMethods from "./json/ditherMethods.json";
import MapModes from "./json/mapModes.json";
import SupportedVersions from "./json/supportedVersions.json";
import WhereSupportBlocksModes from "./json/whereSupportBlocksModes.json";

import "./mapSettings.css";

class MapSettings extends Component {
  render() {
    const {
      getLocaleString,
      coloursJSON,
      optionValue_version,
      onOptionChange_version,
      optionValue_mapSize_x,
      onOptionChange_mapSize_x,
      optionValue_mapSize_y,
      onOptionChange_mapSize_y,
      optionValue_modeNBTOrMapdat,
      onOptionChange_modeNBTOrMapdat,
      optionValue_cropImage,
      onOptionChange_cropImage,
      optionValue_cropImage_zoom,
      onOptionChange_cropImage_zoom,
      optionValue_cropImage_percent_x,
      onOptionChange_cropImage_percent_x,
      optionValue_cropImage_percent_y,
      onOptionChange_cropImage_percent_y,
      optionValue_showGridOverlay,
      onOptionChange_showGridOverlay,
      optionValue_staircasing,
      onOptionChange_staircasing,
      optionValue_whereSupportBlocks,
      onOptionChange_WhereSupportBlocks,
      optionValue_supportBlock,
      setOption_SupportBlock,
      optionValue_noSupportBlocksFirstRow,
      onOptionChange_noSupportBlocksFirstRow,
      optionValue_transparency,
      onOptionChange_transparency,
      optionValue_transparencyTolerance,
      onOptionChange_transparencyTolerance,
      optionValue_mapdatFilenameUseId,
      onOptionChange_mapdatFilenameUseId,
      optionValue_mapdatFilenameIdStart,
      onOptionChange_mapdatFilenameIdStart,
      optionValue_betterColour,
      onOptionChange_BetterColour,
      optionValue_dithering,
      onOptionChange_dithering,
      optionValue_preprocessingEnabled,
      onOptionChange_PreProcessingEnabled,
      preProcessingValue_brightness,
      onOptionChange_PreProcessingBrightness,
      preProcessingValue_contrast,
      onOptionChange_PreProcessingContrast,
      preProcessingValue_saturation,
      onOptionChange_PreProcessingSaturation,
      preProcessingValue_backgroundColourSelect,
      onOptionChange_PreProcessingBackgroundColourSelect,
      preProcessingValue_backgroundColour,
      onOptionChange_PreProcessingBackgroundColour,
      optionValue_extras_moreStaircasingOptions,
      onOptionChange_extras_moreStaircasingOptions,
    } = this.props;
    const setting_mode = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/MODE-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/MODE")}
              {":"}
            </b>
          </Tooltip>
        </div>
        <div className="settingControl">
          <select onChange={onOptionChange_modeNBTOrMapdat} value={optionValue_modeNBTOrMapdat}>
            {Object.values(MapModes).map((mapMode) => (
              <option key={mapMode.uniqueId} value={mapMode.uniqueId}>
                {mapMode.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
    const setting_version = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/VERSION-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/VERSION")}
              {":"}
            </b>
          </Tooltip>
        </div>
        <div className="settingControl">
          <select value={optionValue_version.MCVersion} onChange={onOptionChange_version}>
            {Object.values(SupportedVersions).map((supportedVersion) => (
              <option key={supportedVersion.MCVersion} value={supportedVersion.MCVersion}>
                {supportedVersion.MCVersion}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
    const setting_mapSize = (
      <div className="settingRow">
        <div className="settingLabel">
          <b>
            {getLocaleString("MAP-SETTINGS/MAP-SIZE")}
            {":"}
          </b>
        </div>
        <div className="settingControl">
          <BufferedNumberInput
            min="1"
            max={null}
            step="1"
            value={optionValue_mapSize_x}
            validators={[(t) => !isNaN(t), (t) => t > 0]}
            onValidInput={onOptionChange_mapSize_x}
            style={{ width: "calc(3ch + 2.5em)" }}
          />
          x
          <BufferedNumberInput
            min="1"
            max={null}
            step="1"
            value={optionValue_mapSize_y}
            validators={[(t) => !isNaN(t), (t) => t > 0]}
            onValidInput={onOptionChange_mapSize_y}
            style={{ width: "calc(3ch + 2.5em)" }}
          />
        </div>
      </div>
    );
    let setting_crop = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/CROP/TITLE-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/CROP/TITLE")}
              {":"}
            </b>
          </Tooltip>{" "}
        </div>
        <div className="settingControl">
          <select onChange={onOptionChange_cropImage} value={optionValue_cropImage}>
            {Object.values(CropModes).map((cropMode) => (
              <option key={cropMode.uniqueId} value={cropMode.uniqueId}>
                {getLocaleString(cropMode.localeKey)}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
    let setting_crop_zoom = null;
    let setting_crop_percent_x = null;
    let setting_crop_percent_y = null;
    if (optionValue_cropImage === CropModes.MANUAL.uniqueId) {
      setting_crop_zoom = (
        <div className="settingRow">
          <div className="settingLabel">
            <b>
              {getLocaleString("MAP-SETTINGS/CROP/ZOOM")}
              {":"}
            </b>{" "}
          </div>
          <div className="settingControl">
            <input
              type="range"
              min="10"
              max="50"
              value={optionValue_cropImage_zoom}
              onChange={(e) => onOptionChange_cropImage_zoom(parseInt(e.target.value))}
            />
          </div>
        </div>
      );
      setting_crop_percent_x = (
        <div className="settingRow">
          <div className="settingLabel">
            <b>{"X:"}</b>{" "}
          </div>
          <div className="settingControl">
            <input
              type="range"
              min="0"
              max="100"
              value={optionValue_cropImage_percent_x}
              onChange={(e) => onOptionChange_cropImage_percent_x(parseInt(e.target.value))}
            />
          </div>
          <div className="settingControl">
            <BufferedNumberInput
              min="0"
              max="100"
              step="1"
              value={optionValue_cropImage_percent_x}
              validators={[(t) => !isNaN(t), (t) => t >= 0, (t) => t <= 100]}
              onValidInput={onOptionChange_cropImage_percent_x}
              style={{ width: "3em" }}
            />
          </div>
        </div>
      );
      setting_crop_percent_y = (
        <div className="settingRow">
          <div className="settingLabel">
            <b>{"Y:"}</b>{" "}
          </div>
          <div className="settingControl">
            <input
              type="range"
              min="0"
              max="100"
              value={optionValue_cropImage_percent_y}
              onChange={(e) => onOptionChange_cropImage_percent_y(parseInt(e.target.value))}
            />
          </div>
          <div className="settingControl">
            <BufferedNumberInput
              min="0"
              max="100"
              step="1"
              value={optionValue_cropImage_percent_y}
              validators={[(t) => !isNaN(t), (t) => t >= 0, (t) => t <= 100]}
              onValidInput={onOptionChange_cropImage_percent_y}
              style={{ width: "3em" }}
            />
          </div>
        </div>
      );
    }
    let settingGroup_cropping = (
      <div className={optionValue_cropImage === CropModes.MANUAL.uniqueId ? "settingsGroup" : null}>
        {setting_crop}
        {setting_crop_zoom}
        {setting_crop_percent_x}
        {setting_crop_percent_y}
      </div>
    );
    const setting_grid = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/GRID-OVERLAY-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/GRID-OVERLAY")}
              {":"}
            </b>
          </Tooltip>
        </div>
        <div className="settingControl">
          <input type="checkbox" checked={optionValue_showGridOverlay} onChange={onOptionChange_showGridOverlay} />
        </div>
      </div>
    );
    const setting_staircasing = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/3D/TITLE-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/3D/TITLE")}
              {":"}
            </b>
          </Tooltip>
        </div>
        <div className="settingControl">
          <select onChange={onOptionChange_staircasing} value={optionValue_staircasing}>
            {Object.values(
                      optionValue_modeNBTOrMapdat === MapModes.SCHEMATIC_NBT.uniqueId ? MapModes.SCHEMATIC_NBT.staircaseModes : MapModes.MAPDAT.staircaseModes
                    )
                      .filter((staircaseMode) => optionValue_extras_moreStaircasingOptions || !staircaseMode.extra)
                      .map((staircaseMode) => (
                        <option key={staircaseMode.uniqueId} value={staircaseMode.uniqueId}>
                          {getLocaleString(staircaseMode.localeKey)}
                        </option>
            ))}
          </select>
        </div>
      </div>
    );
    let settings_mapModeConditional;
    if (optionValue_modeNBTOrMapdat === MapModes.SCHEMATIC_NBT.uniqueId) {
      settings_mapModeConditional = (
        <React.Fragment>
          <div className="settingRow">
            <div className="settingLabel">
              <b>
                {getLocaleString("MAP-SETTINGS/NBT-SPECIFIC/WHERE-SUPPORT-BLOCKS/TITLE")}
                {":"}
              </b>
            </div>
            <div className="settingControl">
              <select value={optionValue_whereSupportBlocks} onChange={onOptionChange_WhereSupportBlocks}>
                {Object.values(WhereSupportBlocksModes).map((whereSupportBlocksMode) => (
                  <option key={whereSupportBlocksMode.uniqueId} value={whereSupportBlocksMode.uniqueId}>
                    {getLocaleString(whereSupportBlocksMode.localeKey)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="settingRow">
            <div className="settingLabel">
              <b>
                {getLocaleString("MAP-SETTINGS/NBT-SPECIFIC/SUPPORT-BLOCK-TO-ADD")}
                {":"}
              </b>
            </div>
            <div className="settingControl">
              <AutoCompleteInputBlockToAdd
                coloursJSON={coloursJSON}
                value={optionValue_supportBlock}
                setValue={setOption_SupportBlock}
                optionValue_version={optionValue_version}
              />
            </div>
          </div>
          <div className="settingRow">
            <div className="settingLabel">
              <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/NBT-SPECIFIC/NO-SUPPORT-BLOCKS-FIRST-ROW-TT")}>
                <b>
                  {getLocaleString("MAP-SETTINGS/NBT-SPECIFIC/NO-SUPPORT-BLOCKS-FIRST-ROW")}
                  {":"}
                </b>
              </Tooltip>
            </div>
            <div className="settingControl">
              <input type="checkbox" checked={optionValue_noSupportBlocksFirstRow} onChange={onOptionChange_noSupportBlocksFirstRow} />
            </div>
          </div>
        </React.Fragment>
      );
    } else {
      let setting_transparency = (
        <div className="settingRow">
          <div className="settingLabel">
            <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/MAPDAT-SPECIFIC/TRANSPARENCY-TT")}>
              <b>
                {getLocaleString("MAP-SETTINGS/MAPDAT-SPECIFIC/TRANSPARENCY")}
                {":"}
              </b>
            </Tooltip>{" "}
          </div>
          <div className="settingControl">
            <input type="checkbox" checked={optionValue_transparency} onChange={onOptionChange_transparency} />
          </div>
        </div>
      );
      let setting_transparencyTolerance = null;
      if (optionValue_transparency) {
        setting_transparencyTolerance = (
          <div className="settingRow">
            <div className="settingLabel">
              <b>
                {getLocaleString("MAP-SETTINGS/MAPDAT-SPECIFIC/TRANSPARENCY-TOLERANCE")}
                {":"}
              </b>{" "}
            </div>
            <div className="settingControl">
              <input
                type="range"
                min="0"
                max="256"
                value={optionValue_transparencyTolerance}
                onChange={(e) => onOptionChange_transparencyTolerance(parseInt(e.target.value))}
              />
            </div>
            <div className="settingControl">
              <BufferedNumberInput
                min="0"
                max="256"
                step="1"
                value={optionValue_transparencyTolerance}
                validators={[(t) => !isNaN(t), (t) => t >= 0, (t) => t <= 256]}
                onValidInput={onOptionChange_transparencyTolerance}
                style={{ width: "3em" }}
              />
            </div>
          </div>
        );
      }
      let settingGroup_transparency = (
        <div className={optionValue_transparency ? "settingsGroup" : null}>
          {setting_transparency}
          {setting_transparencyTolerance}
        </div>
      );
      let setting_mapdatFilenameUseId = (
        <div className="settingRow">
          <div className="settingLabel">
            <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/MAPDAT-SPECIFIC/MAPDAT-FILENAME-USE-ID-TT")}>
              <b>
                {getLocaleString("MAP-SETTINGS/MAPDAT-SPECIFIC/MAPDAT-FILENAME-USE-ID")}
                {":"}
              </b>
            </Tooltip>{" "}
          </div>
          <div className="settingControl">
            <input type="checkbox" checked={optionValue_mapdatFilenameUseId} onChange={onOptionChange_mapdatFilenameUseId} />
          </div>
        </div>
      );
      let setting_mapdatFilenameIdStart = null;
      if (optionValue_mapdatFilenameUseId) {
        setting_mapdatFilenameIdStart = (
          <div className="settingRow">
            <div className="settingLabel">
              <b>
                {getLocaleString("MAP-SETTINGS/MAPDAT-SPECIFIC/MAPDAT-FILENAME-ID-RANGE")}
                {":"}
              </b>{" "}
            </div>
            <div className="settingControl">
              <BufferedNumberInput
                min="0"
                step="1"
                value={optionValue_mapdatFilenameIdStart}
                validators={[(t) => !isNaN(t), (t) => t >= 0]}
                onValidInput={onOptionChange_mapdatFilenameIdStart}
                style={{ width: "3em" }}
              />
            </div>
            <div className="settingControl">
              <b>{"-"}</b>
            </div>
            <div className="settingControl">
              <BufferedNumberInput
                value={-1 + optionValue_mapdatFilenameIdStart + optionValue_mapSize_x * optionValue_mapSize_y}
                disabled={true}
                style={{ width: "3em" }}
              />
            </div>
          </div>
        );
      }
      let settingGroup_mapdatFilename = (
        <div className={optionValue_mapdatFilenameUseId ? "settingsGroup" : null}>
          {setting_mapdatFilenameUseId}
          {setting_mapdatFilenameIdStart}
        </div>
      );
      settings_mapModeConditional = (
        <React.Fragment>
          {settingGroup_transparency}
          {settingGroup_mapdatFilename}
        </React.Fragment>
      );
    }
    const setting_betterColour = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/BETTER-COLOUR-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/BETTER-COLOUR")}
              {":"}
            </b>
          </Tooltip>
        </div>
        <div className="settingControl">
          <input type="checkbox" checked={optionValue_betterColour} onChange={onOptionChange_BetterColour} />
        </div>
      </div>
    );
    const setting_dithering = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/DITHERING/TITLE-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/DITHERING/TITLE")}
              {":"}
            </b>
          </Tooltip>
        </div>
        <div className="settingControl">
          <select value={optionValue_dithering} onChange={onOptionChange_dithering}>
            {Object.keys(DitherMethods).map((ditherMethodKey) => (
              <option key={DitherMethods[ditherMethodKey]["uniqueId"]} value={DitherMethods[ditherMethodKey]["uniqueId"]}>
                {"localeKey" in DitherMethods[ditherMethodKey]
                          ? getLocaleString(DitherMethods[ditherMethodKey]["localeKey"])
                          : DitherMethods[ditherMethodKey]["name"]}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
    const setting_preprocessing = (
      <div className="settingRow">
        <div className="settingLabel">
          <b>
            {getLocaleString("MAP-SETTINGS/PREPROCESSING/ENABLE")}
            {":"}
          </b>{" "}
        </div>
        <div className="settingControl">
          <input type="checkbox" checked={optionValue_preprocessingEnabled} onChange={onOptionChange_PreProcessingEnabled} />
        </div>
      </div>
    );
    const setting_preprocessing_brightness = (
      <div className="settingRow">
        <div className="settingLabel">
          <b>
            {getLocaleString("MAP-SETTINGS/PREPROCESSING/BRIGHTNESS")}
            {":"}
          </b>{" "}
        </div>
        <div className="settingControl">
          <input
            type="range"
            min="0"
            max="200"
            value={preProcessingValue_brightness}
            onChange={(e) => onOptionChange_PreProcessingBrightness(parseInt(e.target.value))}
            disabled={!optionValue_preprocessingEnabled}
          />
        </div>
        <div className="settingControl">
          <BufferedNumberInput
            min="0"
            max="200"
            step="1"
            value={preProcessingValue_brightness}
            validators={[(t) => !isNaN(t), (t) => t >= 0, (t) => t <= 200]}
            onValidInput={onOptionChange_PreProcessingBrightness}
            disabled={!optionValue_preprocessingEnabled}
            style={{ width: "3em" }}
          />
        </div>
      </div>
    );
    const setting_preprocessing_contrast = (
      <div className="settingRow">
        <div className="settingLabel">
          <b>
            {getLocaleString("MAP-SETTINGS/PREPROCESSING/CONTRAST")}
            {":"}
          </b>{" "}
        </div>
        <div className="settingControl">
          <input
            type="range"
            min="0"
            max="200"
            value={preProcessingValue_contrast}
            onChange={(e) => onOptionChange_PreProcessingContrast(parseInt(parseInt(e.target.value)))}
            disabled={!optionValue_preprocessingEnabled}
          />
        </div>
        <div className="settingControl">
          <BufferedNumberInput
            min="0"
            max="200"
            step="1"
            value={preProcessingValue_contrast}
            validators={[(t) => !isNaN(t), (t) => t >= 0, (t) => t <= 200]}
            onValidInput={onOptionChange_PreProcessingContrast}
            disabled={!optionValue_preprocessingEnabled}
            style={{ width: "3em" }}
          />
        </div>
      </div>
    );
    const setting_preprocessing_saturation = (
      <div className="settingRow">
        <div className="settingLabel">
          <b>
            {getLocaleString("MAP-SETTINGS/PREPROCESSING/SATURATION")}
            {":"}
          </b>{" "}
        </div>
        <div className="settingControl">
          <input
            type="range"
            min="0"
            max="200"
            value={preProcessingValue_saturation}
            onChange={(e) => onOptionChange_PreProcessingSaturation(parseInt(e.target.value))}
            disabled={!optionValue_preprocessingEnabled}
          />
        </div>
        <div className="settingControl">
          <BufferedNumberInput
            min="0"
            max="200"
            step="1"
            value={preProcessingValue_saturation}
            validators={[(t) => !isNaN(t), (t) => t >= 0, (t) => t <= 200]}
            onValidInput={onOptionChange_PreProcessingSaturation}
            disabled={!optionValue_preprocessingEnabled}
            style={{ width: "3em" }}
          />
        </div>
      </div>
    );
    const setting_preprocessing_background = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/PREPROCESSING/BACKGROUND/TITLE-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/PREPROCESSING/BACKGROUND/TITLE")}
              {":"}
            </b>
          </Tooltip>{" "}
        </div>
        <div className="settingControl">
          <select
            onChange={onOptionChange_PreProcessingBackgroundColourSelect}
            value={preProcessingValue_backgroundColourSelect}
            disabled={!optionValue_preprocessingEnabled}
          >
            {Object.values(BackgroundColourModes).map((backgroundColourMode) => (
              <option key={backgroundColourMode.uniqueId} value={backgroundColourMode.uniqueId}>
                {getLocaleString(backgroundColourMode.localeKey)}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
    const setting_preprocessing_backgroundColour = (
      <div className="settingRow">
        <div className="settingLabel">
          <b>
            {getLocaleString("MAP-SETTINGS/PREPROCESSING/BACKGROUND-COLOUR")}
            {":"}
          </b>{" "}
        </div>
        <div className="settingControl">
          <input
            type="color"
            value={preProcessingValue_backgroundColour}
            onChange={onOptionChange_PreProcessingBackgroundColour}
            disabled={!optionValue_preprocessingEnabled || preProcessingValue_backgroundColourSelect === BackgroundColourModes.OFF.uniqueId}
          />
        </div>
      </div>
    );
    const settingGroup_preprocessing = (
      <React.Fragment>
        <details>
          <summary>{getLocaleString("MAP-SETTINGS/PREPROCESSING/TITLE")}</summary>
          <div className={optionValue_preprocessingEnabled ? "settingsGroup" : null}>
            {setting_preprocessing}
            {setting_preprocessing_brightness}
            {setting_preprocessing_contrast}
            {setting_preprocessing_saturation}
            {setting_preprocessing_background}
            {setting_preprocessing_backgroundColour}
          </div>
        </details>
      </React.Fragment>
    );
    const setting_extras_moreStaircasingOptions = (
      <div className="settingRow">
        <div className="settingLabel">
          <Tooltip tooltipText={getLocaleString("MAP-SETTINGS/EXTRAS/MORE-STAIRCASING-OPTIONS-TT")}>
            <b>
              {getLocaleString("MAP-SETTINGS/EXTRAS/MORE-STAIRCASING-OPTIONS")}
              {":"}
            </b>
          </Tooltip>{" "}
        </div>
        <div className="settingControl">
          <input type="checkbox" checked={optionValue_extras_moreStaircasingOptions} onChange={onOptionChange_extras_moreStaircasingOptions} />
        </div>
      </div>
    );
    const settingGroup_extras = (
      <React.Fragment>
        <details>
          <summary>{getLocaleString("MAP-SETTINGS/EXTRAS/TITLE")}</summary>
          {setting_extras_moreStaircasingOptions}
        </details>
      </React.Fragment>
    );
    const settingsDiv = (
      <div className="section settingsDiv">
        <h2>{getLocaleString("MAP-SETTINGS/TITLE")}</h2>
        {setting_mode}
        {setting_version}
        {setting_mapSize}
        {settingGroup_cropping}
        {setting_grid}
        {setting_staircasing}
        {settings_mapModeConditional}
        {setting_betterColour}
        {setting_dithering}
        {settingGroup_preprocessing}
        {settingGroup_extras}
      </div>
    );
    return settingsDiv;
  }
}

export default MapSettings;
